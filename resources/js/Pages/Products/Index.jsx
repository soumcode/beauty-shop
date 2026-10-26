import { Head, Link, router, usePage } from '@inertiajs/react'
import { Heart, Sparkles, Search } from 'lucide-react'
import { useState } from 'react'

import PublicLayout from '@/layouts/PublicLayout'

import {
    Card,
    CardContent,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export default function Index({
    products,
    categories,
    filters,
    favoriteProductIds = [],
}) {
    const { auth } = usePage().props
    const user = auth?.user
    const [isLoading, setIsLoading] = useState(false)

    const isFavorite = (productId) => {
        return favoriteProductIds.includes(Number(productId))
    }

    const toggleFavorite = (product) => {
        if (!user) {
            router.visit(route('login'))
            return
        }

        if (isFavorite(product.id)) {
            router.delete(
                route(
                    'client.favorites.destroy',
                    product.id
                ),
                {
                    preserveScroll: true,
                }
            )
        } else {
            router.post(
                route(
                    'client.favorites.store',
                    product.id
                ),
                {},
                {
                    preserveScroll: true,
                }
            )
        }
    }

    const handleSearch = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const search = formData.get('search');
        const category = formData.get('category');
        const min_price = formData.get('min_price');
        const max_price = formData.get('max_price');
        const sort = formData.get('sort');

        setIsLoading(true)
        router.get(route('products.index'), { search, category, min_price, max_price, sort }, {
            preserveState: true,
            replace: true,
            onFinish: () => setIsLoading(false),
        });
    }

    return (
        <>
        <Head
            title="Nos produits"
            meta={{
                description: 'Parcourez le catalogue de soins et produits de beauté Beauty Shop à Abidjan. Filtrez par catégorie, prix et avis.',
                'og:type': 'website',
                'og:site_name': 'Beauty Shop',
            }}
        />
        <main className="min-h-screen bg-muted/30">

            {/* Page Header */}
            <div className="border-b bg-background relative overflow-hidden">
                <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
                    <div className="flex flex-col gap-2">
                        <Badge variant="outline" className="w-fit px-3 py-0.5 text-xs font-medium border-primary/30 text-primary bg-primary/5">
                            <Sparkles className="mr-1 h-3 w-3" />
                            Collection Exclusive
                        </Badge>
                        <h1 className="text-3xl font-heading font-bold tracking-tight sm:text-5xl">
                            L'art de la <span className="text-primary">Beauté</span>
                        </h1>
                        <p className="mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
                            Explorez notre sélection rigoureuse de produits premium conçus pour révéler votre éclat naturel.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">

                {/* Filters Card */}
                <Card className="mb-12 border-primary/10 shadow-sm transition-all hover:shadow-md">
                    <CardContent className="pt-6">
                        <form
                            key={`${filters.search ?? ''}|${filters.category ?? ''}|${filters.min_price ?? ''}|${filters.max_price ?? ''}|${filters.sort ?? 'newest'}`}
                            onSubmit={handleSearch}
                            className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-5"
                        >
                            <div className="relative md:col-span-2 lg:col-span-2">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <label htmlFor="product-search" className="sr-only">Rechercher un produit</label>
                                <Input
                                    id="product-search"
                                    name="search"
                                    placeholder="Rechercher un produit d'exception..."
                                    defaultValue={
                                        filters.search ?? ''
                                    }
                                    className="pl-10"
                                />
                            </div>

                            <label htmlFor="product-category" className="sr-only">Filtrer par catégorie</label>
                            <select
                                id="product-category"
                                name="category"
                                defaultValue={
                                    filters.category ?? ''
                                }
                                className="h-10 rounded-md border bg-background px-3 focus:ring-primary"
                            >
                                <option value="">
                                    Toutes les catégories
                                </option>

                                {categories.map(
                                    (category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    )
                                )}
                            </select>

                            <Input
                                name="min_price"
                                type="number"
                                min="0"
                                inputMode="numeric"
                                aria-label="Prix minimum en FCFA"
                                placeholder="Prix minimum"
                                defaultValue={filters.min_price ?? ''}
                            />

                            <Input
                                name="max_price"
                                type="number"
                                min="0"
                                inputMode="numeric"
                                aria-label="Prix maximum en FCFA"
                                placeholder="Prix maximum"
                                defaultValue={filters.max_price ?? ''}
                            />

                            <label htmlFor="product-sort" className="sr-only">Trier les produits</label>
                            <select
                                id="product-sort"
                                name="sort"
                                defaultValue={filters.sort ?? 'newest'}
                                className="h-11 rounded-md border bg-background px-3 focus:ring-primary"
                            >
                                <option value="newest">Plus récents</option>
                                <option value="price_asc">Prix croissant</option>
                                <option value="price_desc">Prix décroissant</option>
                                <option value="top_rated">Mieux notés</option>
                            </select>

                            <Button type="submit" className="min-h-11 px-8 font-semibold shadow-sm shadow-primary/20 transition-all hover:shadow-md md:col-span-2 lg:col-span-5">
                                Rechercher
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Products Grid */}
                <p className="sr-only" aria-live="polite">
                    {products.total} produit{products.total === 1 ? '' : 's'} trouvé{products.total === 1 ? '' : 's'}.
                </p>
                {isLoading ? (
                    <div
                        role="status"
                        aria-live="polite"
                        aria-busy="true"
                        className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
                    >
                        <span className="sr-only">Chargement des produits…</span>
                        {Array.from({ length: 8 }, (_, index) => (
                            <div
                                key={index}
                                aria-hidden="true"
                                className="animate-pulse overflow-hidden rounded-xl border bg-card"
                            >
                                <div className="aspect-square bg-muted" />
                                <div className="space-y-3 p-3 sm:p-5">
                                    <div className="h-4 w-3/4 rounded bg-muted" />
                                    <div className="h-5 w-1/2 rounded bg-muted" />
                                    <div className="h-10 rounded bg-muted" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : products.data.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                        {products.data.map(
                            (product) => (
                                <article
                                    key={product.id}
                                    className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-1"
                                >
                                    <div className="relative aspect-square bg-muted overflow-hidden">
                                        {product.image ? (
                                            <img
                                                src={`/storage/${product.image}`}
                                                alt={product.name}
                                                width="600"
                                                height="600"
                                                loading="lazy"
                                                decoding="async"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-muted-foreground">
                                                Aucune image
                                            </div>
                                        )}

                                        {user && (
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                size="icon"
                                                className="absolute right-2 top-2 h-11 w-11 rounded-full shadow-md backdrop-blur-sm bg-white/80 dark:bg-zinc-900/80 transition-all hover:scale-110"
                                                onClick={() =>
                                                    toggleFavorite(
                                                        product
                                                    )
                                                }
                                                title={
                                                    isFavorite(
                                                        product.id
                                                    )
                                                        ? 'Retirer des favoris'
                                                        : 'Ajouter aux favoris'
                                                }
                                                aria-label={
                                                    isFavorite(
                                                        product.id
                                                    )
                                                        ? 'Retirer des favoris'
                                                        : 'Ajouter aux favoris'
                                                    }
                                                >
                                                <Heart
                                                    className={`h-4 w-4 transition-colors ${
                                                        isFavorite(
                                                            product.id
                                                        )
                                                            ? 'fill-current text-destructive'
                                                            : 'text-muted-foreground'
                                                    }`}
                                                />
                                            </Button>
                                        )}
                                    </div>

                                    <CardContent className="p-3 sm:p-5">
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <Badge variant="secondary" className="max-w-[55%] truncate px-2 py-0.5 text-[10px] sm:text-xs">
                                                {
                                                    product.category?.name
                                                }
                                            </Badge>

                                            {product.stock > 0 ? (
                                                <Badge className="border-green-500/20 bg-green-500/10 px-1.5 py-0.5 text-[10px] text-green-600 dark:text-green-400 sm:text-[11px]">
                                                    En stock
                                                </Badge>
                                            ) : (
                                                <Badge variant="destructive" className="px-1.5 py-0.5 text-[10px] sm:text-[11px]">
                                                    Rupture
                                                </Badge>
                                            )}
                                        </div>

                                        <h2 className="text-sm font-heading font-bold leading-tight group-hover:text-primary transition-colors sm:text-lg">
                                            {product.name}
                                        </h2>

                                        <p className="mt-2 text-base font-extrabold text-foreground sm:text-2xl">
                                            {Number(
                                                product.price
                                            ).toLocaleString(
                                                'fr-FR'
                                            )}{' '}
                                            FCFA
                                        </p>

                                        <Button
                                            asChild
                                            className="mt-4 h-10 w-full text-sm font-semibold shadow-sm transition-all hover:shadow-lg hover:bg-primary/90 sm:mt-6 sm:h-12 sm:text-base"
                                        >
                                            <Link
                                                href={route(
                                                    'products.show',
                                                    product.slug
                                                )}
                                            >
                                                Voir le produit
                                            </Link>
                                        </Button>
                                    </CardContent>
                                </article>
                            )
                        )}
                    </div>
                ) : (
                    <Card className="border-dashed">
                        <CardContent className="py-20 text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                                <Search className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <h2 className="text-2xl font-bold">
                                Aucun produit trouvé
                            </h2>
                            <p className="mt-2 text-muted-foreground">
                                Essayez une autre recherche ou explorez une autre catégorie.
                            </p>
                        </CardContent>
                    </Card>
                )}

                {/* Pagination */}
                <nav aria-label="Pagination des produits" className="mt-12 flex flex-wrap justify-center gap-2">
                    {products.links.map(
                        (link, index) => (
                            link.url ? (
                                <Link
                                    key={index}
                                    href={link.url}
                                    onStart={() => setIsLoading(true)}
                                    onFinish={() => setIsLoading(false)}
                                    aria-label={link.label.includes('Previous') ? 'Page précédente' : link.label.includes('Next') ? 'Page suivante' : `Page ${link.label}`}
                                    aria-current={link.active ? 'page' : undefined}
                                    className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border px-4 py-2 text-sm transition-all ${
                                        link.active
                                            ? 'border-primary bg-primary/10 font-semibold text-foreground'
                                            : 'hover:border-primary/50 hover:bg-primary/10 hover:text-primary'
                                    }`}
                                >
                                    {link.label.replace(/<[^>]*>/g, '').replace('&laquo;', '‹').replace('&raquo;', '›')}
                                </Link>
                            ) : (
                                <span
                                    key={index}
                                    aria-disabled="true"
                                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border bg-muted px-4 py-2 text-sm opacity-50"
                                >
                                    {link.label.replace(/<[^>]*>/g, '').replace('&laquo;', '‹').replace('&raquo;', '›')}
                                </span>
                            )
                        )
                    )}
                </nav>
            </div>
        </main>
        </>
    )
}

Index.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
