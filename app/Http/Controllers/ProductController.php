<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function home()
    {
        return Inertia::render('Welcome', [
            'categories' => $this->publicCategories(),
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
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:120'],
            'category' => ['nullable', 'integer', 'exists:categories,id'],
            'min_price' => ['nullable', 'numeric', 'min:0'],
            'max_price' => ['nullable', 'numeric', 'min:0', 'gte:min_price'],
            'sort' => ['nullable', Rule::in(['newest', 'price_asc', 'price_desc', 'top_rated'])],
        ], [
            'search.max' => 'La recherche ne peut pas dépasser 120 caractères.',
            'category.exists' => 'La catégorie sélectionnée est invalide.',
            'min_price.numeric' => 'Le prix minimum doit être un nombre.',
            'min_price.min' => 'Le prix minimum ne peut pas être négatif.',
            'max_price.numeric' => 'Le prix maximum doit être un nombre.',
            'max_price.min' => 'Le prix maximum ne peut pas être négatif.',
            'max_price.gte' => 'Le prix maximum doit être supérieur ou égal au prix minimum.',
            'sort' => 'Le tri sélectionné est invalide.',
        ]);

        $products = Product::with('category')
            ->where('status', 'active')
            ->where('stock', '>', 0)
            ->when($filters['search'] ?? null, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($filters['category'] ?? null, function ($query, $category) {
                $query->where('category_id', $category);
            })
            ->when(
                $filters['min_price'] ?? null,
                fn ($query, $price) => $query->where('price', '>=', $price)
            )
            ->when(
                $filters['max_price'] ?? null,
                fn ($query, $price) => $query->where('price', '<=', $price)
            )
            ->when(
                ($filters['sort'] ?? 'newest') === 'top_rated',
                fn ($query) => $query->withAvg('reviews', 'rating')
            )
            ->when(
                ($filters['sort'] ?? 'newest') === 'price_asc',
                fn ($query) => $query->orderBy('price')->orderByDesc('created_at'),
                fn ($query) => match ($filters['sort'] ?? 'newest') {
                    'price_desc' => $query->orderByDesc('price')->orderByDesc('created_at'),
                    'top_rated' => $query->orderByDesc('reviews_avg_rating')->orderByDesc('created_at'),
                    default => $query->latest(),
                }
            )
            ->paginate(12)
            ->withQueryString();

        $categories = $this->publicCategories();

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
                'search' => $filters['search'] ?? '',
                'category' => $filters['category'] ?? '',
                'min_price' => $filters['min_price'] ?? '',
                'max_price' => $filters['max_price'] ?? '',
                'sort' => $filters['sort'] ?? 'newest',
            ],
            'favoriteProductIds' => $favoriteProductIds,
        ]);
    }

    public function show(Product $product)
    {
        if ($product->status !== 'active' || $product->stock <= 0) {
            abort(404);
        }

        $product = Product::query()
            ->whereKey($product->getKey())
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->with([
                'category',
                'reviews' => function ($query) {
                    $query
                        ->latest()
                        ->with('user:id,name');
                },
            ])
            ->firstOrFail();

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

        $averageRating = round((float) ($product->reviews_avg_rating ?? 0), 1);
        $reviewCount = (int) $product->reviews_count;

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
            'seo' => [
                'description' => Str::limit(strip_tags(
                    $product->description ?: "Découvrez {$product->name} chez Beauty Shop à Abidjan."
                ), 160),
                'url' => route('products.show', $product->slug),
                'image' => $product->image ? asset('storage/'.$product->image) : null,
            ],
            'relatedProducts' => $relatedProducts,
            'isFavorite' => $isFavorite,
            'reviews' => $product->reviews,
            'averageRating' => $averageRating,
            'reviewCount' => $reviewCount,
            'canReview' => $canReview,
            'userReview' => $userReview,
        ]);
    }

    /**
     * @return list<array{id: int, name: string, description: ?string}>
     */
    private function publicCategories(): array
    {
        return Cache::remember('public.active_categories.v2', now()->addHour(), function () {
            return Category::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'description'])
                ->toArray();
        });
    }
}
