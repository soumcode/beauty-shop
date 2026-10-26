<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Inertia\Testing\AssertableInertia as Assert;

test('the homepage is available', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
});

test('homepage ignores an incompatible legacy category cache entry', function () {
    Cache::put('public.active_categories', new stdClass);

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->has('categories', 0));
});

test('public category cache is refreshed when an admin updates a category', function () {
    Cache::flush();
    $category = Category::create([
        'name' => 'Soins visage',
        'slug' => 'soins-visage',
        'is_active' => true,
    ]);

    $this->get('/')
        ->assertInertia(fn (Assert $page) => $page
            ->where('categories.0.name', 'Soins visage'));

    $this->actingAs(User::factory()->create(['role' => 'admin']))
        ->put(route('admin.categories.update', $category), [
            'name' => 'Soins visage et corps',
            'description' => 'Sélection complète',
            'is_active' => false,
        ])
        ->assertRedirect(route('admin.categories.index'));

    $this->get('/')
        ->assertInertia(fn (Assert $page) => $page
            ->missing('categories.0'));
});

test('product details show available recommendations from the same category', function () {
    $category = Category::create([
        'name' => 'Soins visage',
        'slug' => 'soins-visage',
        'is_active' => true,
    ]);

    $otherCategory = Category::create([
        'name' => 'Parfums',
        'slug' => 'parfums',
        'is_active' => true,
    ]);

    $productAttributes = [
        'name' => 'Sérum éclat',
        'description' => 'Sérum de test',
        'price' => 5000,
        'stock' => 3,
        'status' => 'active',
    ];

    $product = Product::create([
        ...$productAttributes,
        'category_id' => $category->id,
        'slug' => 'serum-eclat',
        'gallery_images' => ['products/serum-detail.jpg'],
    ]);

    $recommendation = Product::create([
        ...$productAttributes,
        'category_id' => $category->id,
        'name' => 'Crème hydratante',
        'slug' => 'creme-hydratante',
    ]);

    Product::create([
        ...$productAttributes,
        'category_id' => $otherCategory->id,
        'name' => 'Parfum floral',
        'slug' => 'parfum-floral',
    ]);

    Product::create([
        ...$productAttributes,
        'category_id' => $category->id,
        'name' => 'Soin épuisé',
        'slug' => 'soin-epuise',
        'stock' => 0,
    ]);

    $this->get(route('products.show', $product))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('product.gallery_images.0', 'products/serum-detail.jpg')
            ->where('seo.url', route('products.show', $product->slug))
            ->where('seo.description', 'Sérum de test')
            ->has('relatedProducts', 1)
            ->where('relatedProducts.0.id', $recommendation->id));
});

test('catalog filters products by price range and sorts by ascending price', function () {
    $category = Category::create([
        'name' => 'Soins visage',
        'slug' => 'soins-visage',
        'is_active' => true,
    ]);

    foreach ([
        ['name' => 'Soin premium', 'slug' => 'soin-premium', 'price' => 15000],
        ['name' => 'Soin accessible', 'slug' => 'soin-accessible', 'price' => 5000],
        ['name' => 'Soin hors budget', 'slug' => 'soin-hors-budget', 'price' => 30000],
    ] as $productAttributes) {
        Product::create([
            ...$productAttributes,
            'category_id' => $category->id,
            'stock' => 2,
            'status' => 'active',
        ]);
    }

    $this->get(route('products.index', [
        'category' => $category->id,
        'min_price' => 4000,
        'max_price' => 20000,
        'sort' => 'price_asc',
    ]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('products.data', 2)
            ->where('products.data.0.slug', 'soin-accessible')
            ->where('products.data.1.slug', 'soin-premium')
            ->where('filters.min_price', '4000')
            ->where('filters.max_price', '20000')
            ->where('filters.sort', 'price_asc'));
});

test('catalog rejects a maximum price lower than the minimum price', function () {
    $this->get(route('products.index', [
        'min_price' => 10000,
        'max_price' => 5000,
    ]))
        ->assertRedirect()
        ->assertSessionHasErrors([
            'max_price' => 'Le prix maximum doit être supérieur ou égal au prix minimum.',
        ]);
});
