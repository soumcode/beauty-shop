<?php

namespace App\Http\Controllers;

use App\Mail\PaymentReceivedMail;
use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\Payment;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

class GeniusPayWebhookController extends Controller
{
    public function handle(Request $request): JsonResponse
    {
        $signature = $request->header(
            'X-Webhook-Signature'
        );

        $timestamp = $request->header(
            'X-Webhook-Timestamp'
        );

        $eventHeader = $request->header(
            'X-Webhook-Event'
        );

        if (! $signature || ! $timestamp) {
            return response()->json([
                'message' => 'Signature webhook manquante.',
            ], 401);
        }

        if (
            ! is_numeric($timestamp) ||
            abs(time() - (int) $timestamp) > 300
        ) {
            return response()->json([
                'message' => 'Webhook expiré.',
            ], 400);
        }

        $webhookSecret = config('services.geniuspay.webhook_secret');

        if (! is_string($webhookSecret) || $webhookSecret === '') {
            return response()->json([
                'message' => 'Le webhook GeniusPay n’est pas configuré.',
            ], 503);
        }

        $rawPayload = $request->getContent();

        $signedData =
            $timestamp.'.'.$rawPayload;

        $expectedSignature = hash_hmac(
            'sha256',
            $signedData,
            $webhookSecret
        );

        if (
            ! hash_equals(
                $expectedSignature,
                $signature
            )
        ) {
            return response()->json([
                'message' => 'Signature webhook invalide.',
            ], 401);
        }

        $payload = json_decode(
            $rawPayload,
            true
        );

        if (! is_array($payload)) {
            return response()->json([
                'message' => 'Payload invalide.',
            ], 400);
        }

        // Idempotence : On utilise l'event_id du payload comme clé d'idempotence
        $eventId = $payload['event_id'] ?? null;
        if ($eventId) {
            $existingPayment = Payment::where('idempotency_key', $eventId)->first();
            if ($existingPayment && in_array($existingPayment->status, ['completed', 'failed'], true)) {
                return response()->json([
                    'success' => true,
                    'message' => 'Événement déjà traité.',
                ]);
            }
        }

        $event = $payload['event'] ?? $eventHeader;

        if (! $event) {
            return response()->json([
                'message' => 'Événement manquant.',
            ], 400);
        }

        $supportedEvents = [
            'payment.success',
            'payment.failed',
            'payment.cancelled',
            'payment.expired',
        ];

        if (! in_array($event, $supportedEvents, true)) {
            return response()->json([
                'success' => true,
                'message' => 'Événement ignoré.',
            ]);
        }

        $paymentData = $payload['data'] ?? [];

        $reference =
            $paymentData['reference'] ?? null;

        $orderId =
            $paymentData['metadata']['order_id']
            ?? null;

        if (! $reference || ! $orderId) {
            return response()->json([
                'message' => 'Référence ou commande manquante.',
            ], 400);
        }

        $payment = Payment::where(
            'transaction_id',
            $reference
        )->first();

        if (! $payment) {
            return response()->json([
                'message' => 'Paiement introuvable.',
            ], 404);
        }

        if ((string) $payment->order_id !== (string) $orderId) {
            return response()->json([
                'message' => 'La commande ne correspond pas au paiement.',
            ], 400);
        }

        if (
            in_array(
                $payment->status,
                ['completed', 'failed'],
                true
            )
        ) {
            return response()->json([
                'success' => true,
                'message' => 'Paiement déjà traité.',
            ]);
        }

        DB::transaction(function () use (
            $payment,
            $event,
            $payload
        ): void {
            $lockedPayment = Payment::query()
                ->whereKey($payment->getKey())
                ->lockForUpdate()
                ->firstOrFail();

            if (
                in_array(
                    $lockedPayment->status,
                    ['completed', 'failed'],
                    true
                )
            ) {
                return;
            }

            // Mise à jour de la clé d'idempotence
            if (isset($payload['event_id'])) {
                $lockedPayment->update(['idempotency_key' => $payload['event_id']]);
            }

            $order = $lockedPayment->order()
                ->lockForUpdate()
                ->firstOrFail();

            switch ($event) {
                case 'payment.success':
                    $this->handleSuccess(
                        $lockedPayment,
                        $order
                    );
                    $order->loadMissing('user');
                    Mail::to($order->user->email)
                        ->queue((new PaymentReceivedMail($order))->afterCommit());

                    break;

                case 'payment.failed':
                case 'payment.cancelled':
                case 'payment.expired':
                    $this->handleFailure(
                        $lockedPayment,
                        $order,
                        $event
                    );

                    break;
            }
        });

        return response()->json([
            'success' => true,
        ]);
    }

    private function handleSuccess(
        Payment $payment,
        Order $order
    ): void {
        $payment->update([
            'status' => 'completed',
            'paid_at' => now(),
        ]);

        $order->update([
            'payment_status' => 'paid',
        ]);
    }

    private function handleFailure(
        Payment $payment,
        Order $order,
        string $event
    ): void {
        $order->load('items');

        foreach ($order->items as $item) {
            $product = Product::withTrashed()
                ->lockForUpdate()
                ->find($item->product_id);

            if ($product) {
                $product->increment(
                    'stock',
                    (int) $item->quantity
                );
            }
        }

        $payment->update([
            'status' => 'failed',
        ]);

        $order->update([
            'status' => 'cancelled',
            'payment_status' => 'failed',
        ]);

        OrderStatusHistory::create([
            'order_id' => $order->id,

            'status' => 'cancelled',

            'changed_by' => null,

            'comment' => match ($event) {
                'payment.cancelled' => 'Paiement annulé par le client.',

                'payment.expired' => 'Paiement expiré.',

                default => 'Paiement échoué.',
            },
        ]);
    }
}
