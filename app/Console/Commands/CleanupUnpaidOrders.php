<?php

namespace App\Console\Commands;

use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\Product;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class CleanupUnpaidOrders extends Command
{
    protected $signature = 'app:cleanup-unpaid-orders';

    protected $description = 'Restores stock for orders that were never paid after a timeout period';

    public function handle(): int
    {
        $timeoutMinutes = 60; // Orders older than 60 minutes are considered abandoned

        $abandonedOrders = Order::query()
            ->where('status', 'pending')
            ->where('payment_status', 'pending')
            ->where('created_at', '<', now()->subMinutes($timeoutMinutes))
            ->get();

        if ($abandonedOrders->isEmpty()) {
            $this->info('No abandoned orders to clean up.');

            return 0;
        }

        $this->info("Cleaning up {$abandonedOrders->count()} abandoned orders...");

        foreach ($abandonedOrders as $order) {
            DB::transaction(function () use ($order) {
                $lockedOrder = Order::query()
                    ->whereKey($order->getKey())
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($lockedOrder->status !== 'pending' || $lockedOrder->payment_status !== 'pending') {
                    return;
                }

                $lockedOrder->load('items');

                foreach ($lockedOrder->items as $item) {
                    $product = Product::withTrashed()
                        ->lockForUpdate()
                        ->find($item->product_id);

                    if ($product) {
                        $product->increment('stock', (int) $item->quantity);
                    }
                }

                $lockedOrder->update([
                    'status' => 'cancelled',
                    'payment_status' => 'failed',
                ]);

                OrderStatusHistory::create([
                    'order_id' => $lockedOrder->id,
                    'status' => 'cancelled',
                    'changed_by' => null,
                    'comment' => 'Commande annulée automatiquement : délai de paiement expiré.',
                ]);
            });
        }

        $this->info('Abandoned orders cleaned up successfully.');

        return 0;
    }
}
