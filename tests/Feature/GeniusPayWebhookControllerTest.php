<?php

use App\Mail\PaymentReceivedMail;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderStatusHistory;
use App\Models\Payment;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

test('webhook URLs accept POST requests and validate their signatures', function () {
    foreach ([
        '/webhook/geniuspay',
        '/webhooks/geniuspay',
    ] as $url) {
        $this->post($url)
            ->assertUnauthorized()
            ->assertJson([
                'message' => 'Signature webhook manquante.',
            ]);
    }
});

test('webhook rejects signatures when its secret is not configured', function () {
    config(['services.geniuspay.webhook_secret' => null]);

    $timestamp = (string) time();
    $rawPayload = json_encode([
        'event' => 'payment.success',
        'data' => [
            'reference' => 'untrusted-reference',
            'metadata' => ['order_id' => '1'],
        ],
    ], JSON_THROW_ON_ERROR);

    $response = $this->call(
        'POST',
        route('geniuspay.webhook'),
        [],
        [],
        [],
        [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_X_WEBHOOK_TIMESTAMP' => $timestamp,
            'HTTP_X_WEBHOOK_SIGNATURE' => hash_hmac(
                'sha256',
                $timestamp.'.'.$rawPayload,
                ''
            ),
        ],
        $rawPayload
    );

    $response
        ->assertStatus(503)
        ->assertJson([
            'message' => 'Le webhook GeniusPay n’est pas configuré.',
        ]);
});

test('successful payment queues one French receipt even when the webhook is repeated', function () {
    config(['services.geniuspay.webhook_secret' => 'test-webhook-secret']);
    Mail::fake();

    $user = User::factory()->create([
        'role' => 'client',
    ]);
    $order = Order::create([
        'user_id' => $user->id,
        'status' => 'pending',
        'subtotal' => 12000,
        'delivery_fee' => 2000,
        'total' => 14000,
        'payment_method' => 'online',
        'payment_status' => 'pending',
        'delivery_name' => $user->name,
        'delivery_phone' => '0700000000',
        'delivery_city' => 'Abidjan',
        'delivery_commune' => 'Cocody',
        'delivery_quartier' => 'Riviera',
        'delivery_address' => 'Adresse de test',
    ]);
    $payment = Payment::create([
        'order_id' => $order->id,
        'transaction_id' => 'payment-reference-success',
        'amount' => 14000,
        'currency' => 'XOF',
        'status' => 'pending',
    ]);
    $payload = [
        'event_id' => 'payment-event-success',
        'event' => 'payment.success',
        'data' => [
            'reference' => $payment->transaction_id,
            'metadata' => [
                'order_id' => (string) $order->id,
            ],
        ],
    ];
    $timestamp = (string) time();
    $rawPayload = json_encode($payload, JSON_THROW_ON_ERROR);
    $server = [
        'CONTENT_TYPE' => 'application/json',
        'HTTP_X_WEBHOOK_TIMESTAMP' => $timestamp,
        'HTTP_X_WEBHOOK_SIGNATURE' => hash_hmac(
            'sha256',
            $timestamp.'.'.$rawPayload,
            'test-webhook-secret'
        ),
    ];

    $this->call('POST', route('geniuspay.webhook'), [], [], [], $server, $rawPayload)
        ->assertOk()
        ->assertJson(['success' => true]);
    $this->call('POST', route('geniuspay.webhook'), [], [], [], $server, $rawPayload)
        ->assertOk()
        ->assertJson(['success' => true]);

    $this->assertDatabaseHas('payments', [
        'id' => $payment->id,
        'status' => 'completed',
        'idempotency_key' => 'payment-event-success',
    ]);
    $this->assertDatabaseHas('orders', [
        'id' => $order->id,
        'payment_status' => 'paid',
    ]);
    Mail::assertQueuedTimes(PaymentReceivedMail::class, 1);
    Mail::assertQueued(PaymentReceivedMail::class, fn (PaymentReceivedMail $mail): bool => $mail->order->is($order));
});

test('a failed payment webhook cannot restore stock twice when a concurrent callback finishes first', function () {
    config(['services.geniuspay.webhook_secret' => 'test-webhook-secret']);

    $user = User::factory()->create();
    $category = Category::create([
        'name' => 'Parfums',
        'slug' => 'parfums',
    ]);
    $product = Product::create([
        'category_id' => $category->id,
        'name' => 'Parfum Fresh',
        'slug' => 'parfum-fresh',
        'price' => 18000,
        'stock' => 3,
        'status' => 'active',
    ]);
    $order = Order::create([
        'user_id' => $user->id,
        'status' => 'pending',
        'subtotal' => 36000,
        'delivery_fee' => 2000,
        'total' => 38000,
        'payment_method' => 'online',
        'payment_status' => 'pending',
        'delivery_name' => 'Awa',
        'delivery_phone' => '0700000000',
        'delivery_city' => 'Abidjan',
        'delivery_commune' => 'Cocody',
        'delivery_quartier' => 'Riviera',
        'delivery_address' => 'Près de la pharmacie',
    ]);
    OrderItem::create([
        'order_id' => $order->id,
        'product_id' => $product->id,
        'quantity' => 2,
        'unit_price' => 18000,
        'total' => 36000,
    ]);
    $payment = Payment::create([
        'order_id' => $order->id,
        'transaction_id' => 'payment-reference-123',
        'amount' => 38000,
        'currency' => 'XOF',
        'status' => 'pending',
    ]);

    $concurrentCallbackHasFinished = false;
    Payment::retrieved(function (Payment $retrievedPayment) use (
        &$concurrentCallbackHasFinished,
        $order,
        $product
    ): void {
        if ($concurrentCallbackHasFinished) {
            return;
        }

        $concurrentCallbackHasFinished = true;

        DB::table('payments')
            ->where('id', $retrievedPayment->id)
            ->update(['status' => 'failed']);
        DB::table('products')
            ->where('id', $product->id)
            ->increment('stock', 2);
        DB::table('orders')
            ->where('id', $order->id)
            ->update([
                'status' => 'cancelled',
                'payment_status' => 'failed',
            ]);
        OrderStatusHistory::create([
            'order_id' => $order->id,
            'status' => 'cancelled',
            'changed_by' => null,
            'comment' => 'Paiement échoué.',
        ]);
    });

    $payload = [
        'event' => 'payment.failed',
        'data' => [
            'reference' => $payment->transaction_id,
            'metadata' => [
                'order_id' => (string) $order->id,
            ],
        ],
    ];
    $timestamp = (string) time();
    $rawPayload = json_encode($payload, JSON_THROW_ON_ERROR);

    $response = $this->call(
        'POST',
        route('geniuspay.webhook'),
        [],
        [],
        [],
        [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_X_WEBHOOK_TIMESTAMP' => $timestamp,
            'HTTP_X_WEBHOOK_SIGNATURE' => hash_hmac(
                'sha256',
                $timestamp.'.'.$rawPayload,
                'test-webhook-secret'
            ),
        ],
        $rawPayload
    );

    $response->assertOk()->assertJson(['success' => true]);
    $this->assertDatabaseHas('payments', [
        'id' => $payment->id,
        'status' => 'failed',
    ]);
    $this->assertDatabaseHas('orders', [
        'id' => $order->id,
        'status' => 'cancelled',
        'payment_status' => 'failed',
    ]);
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock' => 5,
    ]);
    $this->assertDatabaseCount('order_status_histories', 1);
});
