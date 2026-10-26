<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductRequest;
use App\Http\Requests\Admin\UpdateProductRequest;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $products = Product::with('category')
            ->when($search, function ($query, $search) {
                $query->where(
                    'name',
                    'like',
                    "%{$search}%"
                );
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render(
            'Admin/Products/Index',
            [
                'products' => $products,

                'filters' => [
                    'search' => $search,
                ],
            ]
        );
    }

    /**
     * Tableau de gestion du stock.
     */
    public function stock(Request $request)
    {
        $search = $request->input('search');

        $products = Product::with('category')
            ->when($search, function ($query, $search) {
                $query->where(
                    'name',
                    'like',
                    "%{$search}%"
                );
            })
            ->orderBy('stock')
            ->orderBy('name')
            ->paginate(15)
            ->withQueryString();

        $statistics = [
            'totalProducts' => Product::count(),

            'totalUnits' => (int) Product::sum(
                'stock'
            ),

            'outOfStock' => Product::where(
                'stock',
                0
            )->count(),

            'lowStock' => Product::whereBetween(
                'stock',
                [1, 5]
            )->count(),

            'availableProducts' => Product::where(
                'stock',
                '>',
                5
            )->count(),
        ];

        return Inertia::render(
            'Admin/Stock/Index',
            [
                'products' => $products,
                'statistics' => $statistics,

                'filters' => [
                    'search' => $search,
                ],
            ]
        );
    }

    public function create()
    {
        $categories = Category::where(
            'is_active',
            true
        )
            ->orderBy('name')
            ->get();

        return Inertia::render(
            'Admin/Products/Create',
            [
                'categories' => $categories,
            ]
        );
    }

    public function store(StoreProductRequest $request)
    {
        $validated = $request->validated();

        if ($request->hasFile('image')) {
            $validated['image'] =
                $request
                    ->file('image')
                    ->store(
                        'products',
                        'public'
                    );
        }

        $validated['gallery_images'] = collect(
            $request->file('gallery_images', [])
        )->map(fn ($image) => $image->store('products', 'public'))
            ->all();

        $validated['created_by'] =
            auth()->id();

        Product::create($validated);

        return redirect()
            ->route('admin.products.index')
            ->with(
                'success',
                'Produit créé avec succès.'
            );
    }

    public function edit(Product $product)
    {
        $categories = Category::where(
            'is_active',
            true
        )
            ->orderBy('name')
            ->get();

        return Inertia::render(
            'Admin/Products/Edit',
            [
                'product' => $product,
                'categories' => $categories,
            ]
        );
    }

    public function update(
        UpdateProductRequest $request,
        Product $product
    ) {
        $validated = $request->validated();
        $currentGalleryImages = $product->gallery_images ?? [];
        $imagesToRemove = array_intersect(
            $validated['gallery_images_to_remove'] ?? [],
            $currentGalleryImages
        );
        $galleryImages = array_values(array_diff(
            $currentGalleryImages,
            $imagesToRemove
        ));

        if ($request->hasFile('image')) {

            if ($product->image) {
                Storage::disk('public')->delete(
                    $product->image
                );
            }

            $validated['image'] =
                $request
                    ->file('image')
                    ->store(
                        'products',
                        'public'
                    );
        }

        foreach ($request->file('gallery_images', []) as $image) {
            $galleryImages[] = $image->store('products', 'public');
        }

        $validated['gallery_images'] = $galleryImages;
        unset($validated['gallery_images_to_remove']);

        $product->update(
            $validated
        );

        foreach ($imagesToRemove as $image) {
            Storage::disk('public')->delete($image);
        }

        return redirect()
            ->route('admin.products.index')
            ->with(
                'success',
                'Produit modifié avec succès.'
            );
    }

    public function destroy(
        Product $product
    ) {
        $product->delete();

        return redirect()
            ->route('admin.products.index')
            ->with(
                'success',
                'Produit supprimé avec succès.'
            );
    }
}
