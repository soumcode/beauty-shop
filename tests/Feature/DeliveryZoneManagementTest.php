<?php

use App\Models\DeliveryZone;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('admin can create, edit, and delete delivery-zone fees', function () {
    $admin = User::factory()->create([
        'role' => 'admin',
    ]);

    $this->actingAs($admin)
        ->get(route('admin.delivery-zones.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/DeliveryZones/Index', false)
            ->where('defaultDeliveryFee', 2000)
            ->has('zones', 0));

    $this->post(route('admin.delivery-zones.store'), [
        'city' => 'Abidjan',
        'commune' => 'Cocody',
        'delivery_fee' => 1500,
        'is_active' => true,
    ])
        ->assertRedirectToRoute('admin.delivery-zones.index');

    $zone = DeliveryZone::query()->sole();

    $this->patch(route('admin.delivery-zones.update', $zone), [
        'city' => 'Abidjan',
        'commune' => 'Cocody',
        'delivery_fee' => 2500,
        'is_active' => false,
    ])
        ->assertRedirectToRoute('admin.delivery-zones.index');

    $this->assertDatabaseHas('delivery_zones', [
        'id' => $zone->id,
        'delivery_fee' => 2500,
        'is_active' => false,
    ]);

    $this->delete(route('admin.delivery-zones.destroy', $zone))
        ->assertRedirectToRoute('admin.delivery-zones.index');

    $this->assertDatabaseMissing('delivery_zones', [
        'id' => $zone->id,
    ]);
});

test('admin cannot create duplicate delivery fees or negative amounts', function () {
    $admin = User::factory()->create([
        'role' => 'admin',
    ]);
    DeliveryZone::create([
        'city' => 'Abidjan',
        'commune' => 'Cocody',
        'delivery_fee' => 1500,
        'is_active' => true,
    ]);

    $this->actingAs($admin)
        ->from(route('admin.delivery-zones.index'))
        ->post(route('admin.delivery-zones.store'), [
            'city' => 'Abidjan',
            'commune' => 'Cocody',
            'delivery_fee' => -1,
            'is_active' => true,
        ])
        ->assertSessionHasErrors([
            'city' => 'Une zone existe déjà pour cette ville et cette commune.',
            'delivery_fee' => 'Les frais de livraison ne peuvent pas être négatifs.',
        ]);

    $this->assertDatabaseCount('delivery_zones', 1);
});

test('clients cannot manage delivery-zone fees', function () {
    $client = User::factory()->create([
        'role' => 'client',
    ]);

    $this->actingAs($client)
        ->get(route('admin.delivery-zones.index'))
        ->assertForbidden();
});
