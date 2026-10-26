<?php

use Inertia\Testing\AssertableInertia as Assert;

test('contact page exposes a normalized configured WhatsApp phone', function () {
    config([
        'services.whatsapp.phone' => '+225 07 00 11 22 33',
    ]);

    $this->get(route('contact'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('Contact', false)
            ->where('whatsappPhone', '2250700112233'));
});

test('contact page safely disables the WhatsApp link when no valid phone is configured', function () {
    config([
        'services.whatsapp.phone' => null,
    ]);

    $this->get(route('contact'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('Contact', false)
            ->where('whatsappPhone', null));
});
