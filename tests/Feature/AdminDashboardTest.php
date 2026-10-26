<?php

use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\User;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia;

test('admin dashboard is accessible for admins', function () {
    $user = User::factory()->create([
        'role' => 'admin',
    ]);

    $response = $this
        ->actingAs($user)
        ->get('/admin');

    $response->assertInertia(fn ($page) => $page
        ->component('Admin/Dashboard', false)
    );
});

test('client dashboard renders for authenticated clients', function () {
    $user = User::factory()->create([
        'role' => 'client',
    ]);

    $this
        ->actingAs($user)
        ->get('/dashboard')
        ->assertInertia(fn ($page) => $page
            ->component('Client/Dashboard', false)
        );
});

test('admin dashboard totals delivered sales for today and the current month', function () {
    $this->travelTo(Carbon::parse('2026-06-15 12:00:00'));
    $admin = User::factory()->create([
        'role' => 'admin',
    ]);

    foreach ([
        ['total' => 10000, 'delivered_at' => '2026-06-15 09:00:00'],
        ['total' => 20000, 'delivered_at' => '2026-06-02 09:00:00'],
        ['total' => 30000, 'delivered_at' => '2026-05-30 09:00:00'],
    ] as $sale) {
        $client = User::factory()->create([
            'role' => 'client',
        ]);
        $order = Order::forceCreate([
            'user_id' => $client->id,
            'status' => 'delivered',
            'subtotal' => $sale['total'],
            'delivery_fee' => 0,
            'total' => $sale['total'],
            'payment_method' => 'cash_on_delivery',
            'payment_status' => 'paid',
            'delivery_name' => $client->name,
            'delivery_phone' => '0700000000',
            'delivery_city' => 'Abidjan',
            'delivery_commune' => 'Cocody',
            'delivery_quartier' => 'Riviera',
            'delivery_address' => 'Adresse de test',
        ]);
        $history = OrderStatusHistory::create([
            'order_id' => $order->id,
            'status' => 'delivered',
            'comment' => 'Commande livrée.',
        ]);
        $history->forceFill([
            'created_at' => $sale['delivered_at'],
            'updated_at' => $sale['delivered_at'],
        ])->save();
    }

    $this->actingAs($admin)
        ->get('/admin')
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->where('statistics.deliveredSalesToday', 10000)
            ->where('statistics.deliveredSalesThisMonth', 30000)
            ->where('statistics.deliveredAmount', 60000));
});
