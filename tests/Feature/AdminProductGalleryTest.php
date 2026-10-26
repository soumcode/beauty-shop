<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

function productGalleryPayload(Category $category): array
{
    return [
        'category_id' => $category->id,
        'name' => 'Sérum éclat',
        'slug' => 'serum-eclat',
        'description' => 'Sérum de test',
        'price' => 5000,
        'stock' => 5,
        'status' => 'active',
    ];
}

function createProductGalleryCategory(): Category
{
    return Category::create([
        'name' => 'Soins visage',
        'slug' => 'soins-visage',
        'is_active' => true,
    ]);
}

test('admin can create a product with additional gallery images', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = createProductGalleryCategory();
    $firstImage = UploadedFile::fake()->image('face-front.jpg');
    $secondImage = UploadedFile::fake()->image('face-side.jpg');

    $this->actingAs($admin)
        ->post(route('admin.products.store'), [
            ...productGalleryPayload($category),
            'gallery_images' => [$firstImage, $secondImage],
        ])
        ->assertRedirect(route('admin.products.index'));

    $product = Product::query()->where('slug', 'serum-eclat')->firstOrFail();

    expect($product->gallery_images)->toHaveCount(2);
    Storage::disk('public')->assertExists($product->gallery_images[0]);
    Storage::disk('public')->assertExists($product->gallery_images[1]);
});

test('admin product images are converted to resized WebP files', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = createProductGalleryCategory();

    $this->actingAs($admin)
        ->post(route('admin.products.store'), [
            ...productGalleryPayload($category),
            'image' => UploadedFile::fake()->image('main.jpg', 1800, 900),
            'gallery_images' => [
                UploadedFile::fake()->image('gallery.png', 64, 64),
            ],
        ])
        ->assertRedirect(route('admin.products.index'));

    $product = Product::query()->where('slug', 'serum-eclat')->firstOrFail();

    expect($product->image)->toEndWith('.webp')
        ->and($product->gallery_images[0])->toEndWith('.webp');

    foreach ([$product->image, $product->gallery_images[0]] as $imagePath) {
        $imageContents = Storage::disk('public')->get($imagePath);
        $imageInfo = getimagesizefromstring($imageContents);

        expect($imageInfo['mime'])->toBe('image/webp')
            ->and(max($imageInfo[0], $imageInfo[1]))->toBeLessThanOrEqual(1600);
    }
});

test('admin cannot upload product images above the maximum dimensions', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = createProductGalleryCategory();

    $this->actingAs($admin)
        ->post(route('admin.products.store'), [
            ...productGalleryPayload($category),
            'image' => UploadedFile::fake()->image('oversized.jpg', 5001, 10),
        ])
        ->assertSessionHasErrors([
            'image' => 'Les dimensions de l’image ne doivent pas dépasser 5 000 × 5 000 pixels.',
        ]);

    expect(Product::query()->where('slug', 'serum-eclat')->exists())->toBeFalse();
});

test('admin can remove and add images in an existing product gallery', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = createProductGalleryCategory();
    $removedImage = 'products/old-gallery-image.jpg';
    $keptImage = 'products/kept-gallery-image.jpg';
    Storage::disk('public')->put($removedImage, 'old image');
    Storage::disk('public')->put($keptImage, 'kept image');

    $product = Product::create([
        ...productGalleryPayload($category),
        'gallery_images' => [$removedImage, $keptImage],
    ]);

    $this->actingAs($admin)
        ->put(route('admin.products.update', $product), [
            ...productGalleryPayload($category),
            'gallery_images_to_remove' => [$removedImage],
            'gallery_images' => [
                UploadedFile::fake()->image('new-gallery-image.jpg'),
            ],
        ])
        ->assertRedirect(route('admin.products.index'));

    $product->refresh();

    expect($product->gallery_images)->toHaveCount(2)
        ->and($product->gallery_images)->toContain($keptImage)
        ->and($product->gallery_images)->not->toContain($removedImage);

    Storage::disk('public')->assertMissing($removedImage);
    Storage::disk('public')->assertExists($keptImage);
    Storage::disk('public')->assertExists($product->gallery_images[1]);
});

test('admin cannot remove a gallery image belonging to another product', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = createProductGalleryCategory();
    $product = Product::create([
        ...productGalleryPayload($category),
        'gallery_images' => ['products/owned-image.jpg'],
    ]);

    $this->actingAs($admin)
        ->put(route('admin.products.update', $product), [
            ...productGalleryPayload($category),
            'gallery_images_to_remove' => ['products/not-owned-image.jpg'],
        ])
        ->assertSessionHasErrors('gallery_images_to_remove.0');

    expect($product->fresh()->gallery_images)->toBe(['products/owned-image.jpg']);
});

test('admin cannot exceed the maximum number of gallery images', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = createProductGalleryCategory();
    $galleryImages = [
        'products/image-one.jpg',
        'products/image-two.jpg',
        'products/image-three.jpg',
        'products/image-four.jpg',
        'products/image-five.jpg',
    ];
    $product = Product::create([
        ...productGalleryPayload($category),
        'gallery_images' => $galleryImages,
    ]);

    $this->actingAs($admin)
        ->put(route('admin.products.update', $product), [
            ...productGalleryPayload($category),
            'gallery_images' => [
                UploadedFile::fake()->image('sixth-gallery-image.jpg'),
            ],
        ])
        ->assertSessionHasErrors('gallery_images');

    expect($product->fresh()->gallery_images)->toBe($galleryImages);
});

test('admin cannot upload a non-image into the product gallery', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = createProductGalleryCategory();

    $this->actingAs($admin)
        ->post(route('admin.products.store'), [
            ...productGalleryPayload($category),
            'gallery_images' => [
                UploadedFile::fake()->create('document.pdf', 100, 'application/pdf'),
            ],
        ])
        ->assertSessionHasErrors('gallery_images.0');

    expect(Product::query()->where('slug', 'serum-eclat')->exists())->toBeFalse();
});
