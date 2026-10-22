<?php

use App\Models\User;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Support\Facades\Notification;

test('unverified client can open the checkout page', function () {
    $user = User::factory()->unverified()->create();

    $this->actingAs($user)
        ->get(route('checkout'))
        ->assertOk();
});

test('unverified client can submit checkout and receives normal validation errors', function () {
    $user = User::factory()->unverified()->create();

    $this->actingAs($user)
        ->from(route('checkout'))
        ->post(route('checkout.store'), [])
        ->assertRedirect(route('checkout'))
        ->assertSessionHasErrors(['name', 'phone', 'city', 'commune', 'quartier', 'address', 'items']);

    $this->assertDatabaseCount('orders', 0);
});

test('verified client can open the checkout page', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('checkout'))
        ->assertOk();
});

test('registering sends the French verification email', function () {
    Notification::fake();

    $this->post(route('register'), [
        'name' => 'Awa',
        'email' => 'awa@example.com',
        'password' => 'password-12345',
        'password_confirmation' => 'password-12345',
    ]);

    $user = User::where('email', 'awa@example.com')->firstOrFail();

    Notification::assertSentTo($user, VerifyEmail::class, function ($notification) use ($user) {
        $mail = $notification->toMail($user);

        return $mail->subject === 'Confirmez votre adresse e-mail - Beauty Shop';
    });
});
