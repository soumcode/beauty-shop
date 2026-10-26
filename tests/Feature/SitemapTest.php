<?php

use App\Models\Category;
use App\Models\Product;

test('sitemap includes public pages and available products only', function () {
    $category = Category::create([
        'name' => 'Soins visage',
        'slug' => 'soins-visage',
        'is_active' => true,
    ]);

    Product::create([
        'category_id' => $category->id,
        'name' => 'Sérum éclat',
        'slug' => 'serum-eclat',
        'price' => 5000,
        'stock' => 2,
        'status' => 'active',
    ]);

    Product::create([
        'category_id' => $category->id,
        'name' => 'Soin épuisé',
        'slug' => 'soin-epuise',
        'price' => 5000,
        'stock' => 0,
        'status' => 'active',
    ]);

    Product::create([
        'category_id' => $category->id,
        'name' => 'Soin masqué',
        'slug' => 'soin-masque',
        'price' => 5000,
        'stock' => 2,
        'status' => 'inactive',
    ]);

    $response = $this->get(route('sitemap'));

    $response->assertOk()
        ->assertHeader('Content-Type', 'application/xml; charset=UTF-8');

    expect($response->getContent())
        ->toContain(route('home'))
        ->toContain(route('products.index'))
        ->toContain(route('products.show', 'serum-eclat'))
        ->not->toContain('soin-epuise')
        ->not->toContain('soin-masque');
});

test('robots file links to the configured sitemap URL', function () {
    $this->get(route('robots'))
        ->assertOk()
        ->assertHeader('Content-Type', 'text/plain; charset=UTF-8')
        ->assertSee('User-agent: *', false)
        ->assertSee('Sitemap: '.rtrim(config('app.url'), '/').'/sitemap.xml', false);
});
