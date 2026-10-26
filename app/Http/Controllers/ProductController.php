<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function home()
    {
        return Inertia::render('Welcome', [
            'categories' => Category::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'description']),
            'featuredProducts' => Product::query()
                ->with('category:id,name')
                ->where('status', 'active')
                ->where('stock', '>', 0)
                ->latest()
                ->limit(3)
                ->get([
                    'id',
                    'category_id',
                    'name',
                    'slug',
                    'description',
                    'price',
                    'image',
                    'stock',
                ]),
            'reviews' => Review::query()
                ->with(['user:id,name', 'product:id,name'])
                ->whereNotNull('comment')
                ->where('comment', '!=', '')
                ->latest()
                ->limit(3)
                ->get(['id', 'user_id', 'product_id', 'rating', 'comment']),
            'averageRating' => round((float) (Review::query()->avg('rating') ?? 0), 1),
            'reviewCount' => Review::query()->count(),
        ]);
    }

    public function index(Request $request)
    {
        $search = $request->input('search');
        $category = $request->input('category');

        $products = Product::with('category')
            ->where('status', 'active')
            ->where('stock', '>', 0)
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($category, function ($query, $category) {
                $query->where(
                    'category_id',
                    $category
                );
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        $categories = Category::where('is_active', true)
            ->orderBy('name')
            ->get();

        $favoriteProductIds = auth()->check()
            ? auth()->user()
                ->favorites()
                ->pluck('product_id')
                ->map(fn ($id) => (int) $id)
                ->values()
                ->all()
            : [];

        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'category' => $category,
            ],
            'favoriteProductIds' => $favoriteProductIds,
        ]);
    }

    public function show(Product $product)
    {
        if ($product->status !== 'active' || $product->stock <= 0) {
            abort(404);
        }

        $product->load([
            'category',
            'reviews' => function ($query) {
                $query
                    ->latest()
                    ->with('user:id,name');
            },
        ]);

        $relatedProducts = Product::query()
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('status', 'active')
            ->where('stock', '>', 0)
            ->latest()
            ->limit(4)
            ->get([
                'id',
                'name',
                'slug',
                'price',
                'image',
            ]);

        $isFavorite = auth()->check()
            ? auth()->user()
                ->favorites()
                ->where('product_id', $product->id)
                ->exists()
            : false;

        $averageRating = $product->reviews()
            ->avg('rating');

        $averageRating = $averageRating
            ? round((float) $averageRating, 1)
            : 0;

        $reviewCount = $product->reviews()->count();

        $canReview = false;
        $userReview = null;

        if (auth()->check()) {
            $userReview = $product->reviews
                ->firstWhere(
                    'user_id',
                    auth()->id()
                );

            $canReview = Order::where(
                'user_id',
                auth()->id()
            )
                ->where(
                    'status',
                    'delivered'
                )
                ->whereHas(
                    'items',
                    function ($query) use ($product) {
                        $query->where(
                            'product_id',
                            $product->id
                        );
                    }
                )
                ->exists();

            if ($userReview) {
                $canReview = false;
            }
        }

        return Inertia::render('Products/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
            'isFavorite' => $isFavorite,
            'reviews' => $product->reviews,
            'averageRating' => $averageRating,
            'reviewCount' => $reviewCount,
            'canReview' => $canReview,
            'userReview' => $userReview,
        ]);
    }
}
