<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AssignDriverBatchRequest;
use App\Http\Requests\Admin\UpdateOrderRequest;
use App\Mail\OrderStatusUpdatedMail;
use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $filters = $this->validatedFilters($request);

        $orders = $this->ordersQuery($filters['search'], $filters['status'], $filters['zone'])
            ->with('user')
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
            'filters' => $filters,
            'statusOptions' => $this->statusOptions(),
            'availableDrivers' => $this->availableDrivers(),
        ]);
    }

    public function export(Request $request)
    {
        $filters = $this->validatedFilters($request);

        return response()->streamDownload(function () use ($filters): void {
            $output = fopen('php://output', 'w');
            if ($output === false) {
                throw new \RuntimeException('Impossible de générer le fichier CSV.');
            }

            fwrite($output, "\xEF\xBB\xBF");

            fputcsv($output, [
                'Commande',
                'Date',
                'Client',
                'E-mail',
                'Téléphone livraison',
                'Ville',
                'Commune',
                'Quartier',
                'Adresse',
                'Statut',
                'Paiement',
                'Sous-total (FCFA)',
                'Frais livraison (FCFA)',
                'Total (FCFA)',
            ], ';', '"', '');

            $this->ordersQuery($filters['search'], $filters['status'], $filters['zone'])
                ->with('user')
                ->lazyById(500)
                ->each(function (Order $order) use ($output): void {
                    fputcsv($output, [
                        $order->id,
                        $order->created_at?->format('Y-m-d H:i:s'),
                        $this->safeCsvCell($order->user?->name),
                        $this->safeCsvCell($order->user?->email),
                        $this->safeCsvCell($order->delivery_phone),
                        $this->safeCsvCell($order->delivery_city),
                        $this->safeCsvCell($order->delivery_commune),
                        $this->safeCsvCell($order->delivery_quartier),
                        $this->safeCsvCell($order->delivery_address),
                        $this->safeCsvCell($order->status),
                        $this->safeCsvCell($order->payment_status),
                        $order->subtotal,
                        $order->delivery_fee,
                        $order->total,
                    ], ';', '"', '');
                });

            fclose($output);
        }, 'commandes-'.now()->format('Y-m-d').'.csv', [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Cache-Control' => 'private, no-store',
        ]);
    }

    /**
     * @return array{search: ?string, status: ?string, zone: ?string}
     */
    private function validatedFilters(Request $request): array
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:120'],
            'status' => ['nullable', Rule::in(array_keys($this->statusOptions()))],
            'zone' => ['nullable', 'string', 'max:120'],
        ], [
            'search.string' => 'La recherche doit être une chaîne de caractères.',
            'search.max' => 'La recherche ne peut pas dépasser 120 caractères.',
            'status.in' => 'Le statut sélectionné est invalide.',
            'zone.string' => 'La zone doit être une chaîne de caractères.',
            'zone.max' => 'La zone ne peut pas dépasser 120 caractères.',
        ]);

        return [
            'search' => $filters['search'] ?? null,
            'status' => $filters['status'] ?? null,
            'zone' => $filters['zone'] ?? null,
        ];
    }

    private function ordersQuery(?string $search, ?string $status, ?string $zone): Builder
    {
        return Order::query()
            ->when($search, function (Builder $query, string $search): void {
                $query->where(function ($query) use ($search) {
                    $query->where('id', $search)
                        ->orWhereHas('user', function ($query) use ($search) {
                            $query->where('name', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%");
                        });
                });
            })
            ->when($status, function (Builder $query, string $status): void {
                $query->where('status', $status);
            })
            ->when($zone, function (Builder $query, string $zone): void {
                $query->where(function ($query) use ($zone) {
                    $query->where('delivery_city', 'like', "%{$zone}%")
                        ->orWhere('delivery_commune', 'like', "%{$zone}%")
                        ->orWhere('delivery_quartier', 'like', "%{$zone}%");
                });
            });
    }

    private function safeCsvCell(?string $value): string
    {
        $value ??= '';

        return preg_match('/^[\s\x00-\x1F]*[=+\-@]/', $value) === 1
            ? "'".$value
            : $value;
    }

    public function show(Order $order)
    {
        $this->authorize('view', $order);

        $order->load([
            'user',
            'items.product',
            'delivery.driver',
            'statusHistories.changedBy',
        ]);

        return Inertia::render('Admin/Orders/Show', [
            'order' => $order,
            'statusOptions' => $this->statusOptions(),
            'nextStatusOptions' => $this->allowedTransitions(
                $order->status
            ),
            'availableDrivers' => $this->availableDrivers(),
        ]);
    }

    public function updateStatus(UpdateOrderRequest $request, Order $order)
    {
        $this->authorize('updateStatus', $order);

        $validated = $request->validated();

        $newStatus = $validated['status'];

        $allowedStatuses = $this->allowedTransitions(
            $order->status
        );

        if (! in_array($newStatus, $allowedStatuses, true)) {
            return back()->withErrors([
                'status' => 'Cette transition de statut n’est pas autorisée.',
            ]);
        }

        DB::transaction(function () use ($order, $newStatus) {
            if ($newStatus === 'cancelled') {
                foreach ($order->items as $item) {
                    $product = Product::withTrashed()
                        ->lockForUpdate()
                        ->find($item->product_id);

                    if ($product) {
                        $product->increment(
                            'stock',
                            $item->quantity
                        );
                    }
                }
            }

            $order->update([
                'status' => $newStatus,
            ]);

            OrderStatusHistory::create([
                'order_id' => $order->id,
                'status' => $newStatus,
                'changed_by' => auth()->id(),
                'comment' => $this->statusComment($newStatus),
            ]);
        });

        // Send status update email to the customer
        Mail::to($order->user->email)->send(new OrderStatusUpdatedMail($order, $newStatus));

        return back()->with(
            'success',
            'Statut de la commande mis à jour.'
        );
    }

    public function assignDriver(
        UpdateOrderRequest $request,
        Order $order
    ) {
        $this->authorize('assignDriver', $order);

        $validated = $request->validated();

        $this->assignOrdersToDriver(
            [$order->id],
            $validated['driver_id'],
            'driver_id'
        );

        return back()->with(
            'success',
            'Livreur affecté à la commande.'
        );
    }

    public function assignDriverBatch(AssignDriverBatchRequest $request)
    {
        $validated = $request->validated();

        $this->assignOrdersToDriver(
            $validated['order_ids'],
            $validated['driver_id']
        );

        return back()->with(
            'success',
            'Commandes affectées au livreur.'
        );
    }

    /**
     * @param  array<int, int>  $orderIds
     */
    private function assignOrdersToDriver(
        array $orderIds,
        int $driverId,
        string $orderErrorField = 'order_ids'
    ): void {
        DB::transaction(function () use ($orderIds, $driverId, $orderErrorField) {
            $driver = User::query()
                ->lockForUpdate()
                ->findOrFail($driverId);

            if ($driver->role !== 'livreur') {
                throw ValidationException::withMessages([
                    'driver_id' => 'Veuillez sélectionner un livreur valide.',
                ]);
            }

            $orders = Order::query()
                ->whereKey($orderIds)
                ->lockForUpdate()
                ->get();

            if ($orders->count() !== count($orderIds)) {
                abort(404);
            }

            foreach ($orders as $order) {
                $this->authorize('assignDriver', $order);

                if ($order->status !== 'ready') {
                    $message = count($orderIds) === 1
                        ? 'Cette commande doit être prête avant d’être affectée à un livreur.'
                        : 'Toutes les commandes sélectionnées doivent être prêtes avant leur affectation.';

                    throw ValidationException::withMessages([
                        $orderErrorField => $message,
                    ]);
                }

                $delivery = $order->delivery()->firstOrNew();
                $delivery->driver_id = $driver->id;
                $delivery->status = 'assigned';
                $delivery->assigned_at = now();
                $delivery->picked_up_at = null;
                $delivery->delivered_at = null;
                $delivery->notes = null;
                $delivery->save();

                $order->update([
                    'status' => 'assigned',
                ]);

                OrderStatusHistory::create([
                    'order_id' => $order->id,
                    'status' => 'assigned',
                    'changed_by' => auth()->id(),
                    'comment' => 'Livreur affecté à la commande.',
                ]);
            }
        });
    }

    /**
     * @return Collection<int, User>
     */
    private function availableDrivers(): Collection
    {
        return User::query()
            ->where('role', 'livreur')
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'phone',
            ]);
    }

    private function statusOptions(): array
    {
        return [
            'pending' => 'En attente',
            'confirmed' => 'Confirmée',
            'preparing' => 'En préparation',
            'ready' => 'Prête',
            'assigned' => 'Affectée à un livreur',
            'out_for_delivery' => 'En cours de livraison',
            'delivered' => 'Livrée',
            'cancelled' => 'Annulée',
        ];
    }

    private function allowedTransitions(string $status): array
    {
        return match ($status) {
            'pending' => [
                'confirmed',
                'cancelled',
            ],

            'confirmed' => [
                'preparing',
                'cancelled',
            ],

            'preparing' => [
                'ready',
                'cancelled',
            ],

            'ready' => [
                'cancelled',
            ],

            'assigned',
            'out_for_delivery',
            'delivered',
            'cancelled' => [],

            default => [],
        };
    }

    private function statusComment(string $status): string
    {
        return match ($status) {
            'confirmed' => 'Commande confirmée.',

            'preparing' => 'Commande en préparation.',

            'ready' => 'Commande prête.',

            'cancelled' => 'Commande annulée.',

            default => 'Statut de la commande mis à jour.',
        };
    }
}
