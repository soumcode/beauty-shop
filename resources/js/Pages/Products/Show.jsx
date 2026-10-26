import {
    Head,
    Link,
    router,
    useForm,
    usePage,
} from '@inertiajs/react'

import {
    Heart,
    Star,
    Trash2,
    ArrowLeft,
    ShoppingCart,
    Sparkles,
} from 'lucide-react'

import { useEffect, useState } from 'react'

import PublicLayout from '@/layouts/PublicLayout'

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'

import { useCart } from '@/contexts/CartContext'

export default function Show({
    product,
    isFavorite = false,
    reviews = [],
    averageRating = 0,
    reviewCount = 0,
    canReview = false,
    userReview = null,
    relatedProducts = [],
    seo,
}) {
    const structuredProduct = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: seo.description,
        sku: String(product.id),
        ...(product.category?.name ? { category: product.category.name } : {}),
        image: seo.image ? [seo.image] : undefined,
        brand: {
            '@type': 'Brand',
            name: 'Beauty Shop',
        },
        offers: {
            '@type': 'Offer',
            url: seo.url,
            priceCurrency: 'XOF',
            price: Number(product.price).toFixed(0),
            availability: product.stock > 0
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            itemCondition: 'https://schema.org/NewCondition',
        },
        ...(reviewCount > 0 ? {
            aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: Number(averageRating).toFixed(1),
                reviewCount,
            },
        } : {}),
    }

    const { auth } = usePage().props
    const user = auth?.user

    const { addToCart, cartItems } = useCart()
    const [cartMessage, setCartMessage] = useState('')
    const productImages = [
        product.image,
        ...(product.gallery_images ?? []),
    ].filter((image, index, images) => image && images.indexOf(image) === index)
    const [selectedImage, setSelectedImage] = useState(
        productImages[0] ?? null
    )

    const [favorite, setFavorite] = useState(
        isFavorite
    )

    const [
        isLoadingFavorite,
        setIsLoadingFavorite,
    ] = useState(false)

    const [selectedRating, setSelectedRating] =
        useState(0)

    const isAvailable = product.stock > 0

    useEffect(() => {
        if (!cartMessage) {
            return
        }

        const timeoutId = window.setTimeout(() => {
            setCartMessage('')
        }, 4000)

        return () => window.clearTimeout(timeoutId)
    }, [cartMessage])

    useEffect(() => {
        setSelectedImage(productImages[0] ?? null)
    }, [product.id])

    const reviewForm = useForm({
        rating: 0,
        comment: '',
    })

    const handleAddToCart = () => {
        const existingItem = cartItems.find(
            (item) => Number(item.id) === Number(product.id)
        )

        if (existingItem && existingItem.quantity >= Number(product.stock)) {
            setCartMessage('La quantité maximale disponible est déjà dans votre panier.')
            return
        }

        if (addToCart(product)) {
            setCartMessage(`${product.name} a été ajouté à votre panier.`)
        } else {
            setCartMessage('Ce produit est actuellement indisponible.')
        }
    }

    const toggleFavorite = () => {
        if (!user) {
            router.visit(route('login'))
            return
        }

        if (isLoadingFavorite) {
            return
        }

        setIsLoadingFavorite(true)

        if (favorite) {
            router.delete(
                route(
                    'client.favorites.destroy',
                    product.id
                ),
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        setFavorite(false)
                    },
                    onFinish: () => {
                        setIsLoadingFavorite(false)
                    },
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
                    onSuccess: () => {
                        setFavorite(true)
                    },
                    onFinish: () => {
                        setIsLoadingFavorite(false)
                    },
                }
            )
        }
    }

    const handleRatingClick = (rating) => {
        setSelectedRating(rating)

        reviewForm.setData(
            'rating',
            rating
        )
    }

    const submitReview = (event) => {
        event.preventDefault()

        if (!reviewForm.data.rating) {
            return
        }

        reviewForm.post(
            route(
                'client.reviews.store',
                product.id
            ),
            {
                preserveScroll: true,
                onSuccess: () => {
                    reviewForm.reset(
                        'rating',
                        'comment'
                    )

                    setSelectedRating(0)
                },
            }
        )
    }

    const deleteReview = (reviewId) => {
        const confirmed = window.confirm(
            'Voulez-vous vraiment supprimer votre avis ?'
        )

        if (!confirmed) {
            return
        }

        router.delete(
            route(
                'client.reviews.destroy',
                reviewId
            ),
            {
                preserveScroll: true,
            }
        )
    }

    const renderStars = (
        rating,
        interactive = false
    ) => {
        if (interactive) {
            return (
                <div
                    className="flex items-center gap-1"
                    role="group"
                    aria-label="Choisir une note sur cinq étoiles"
                    aria-describedby={reviewForm.errors.rating ? 'review-rating-error' : undefined}
                >
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => handleRatingClick(star)}
                            aria-pressed={Number(rating) === star}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-sm transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
                        >
                            <Star
                                className={`h-5 w-5 ${
                                    star <= Number(rating)
                                        ? 'fill-current text-yellow-400'
                                        : 'text-muted-foreground'
                                }`}
                                aria-hidden="true"
                            />
                        </button>
                    ))}
                </div>
            )
        }

        return (
            <div
                className="flex items-center gap-1"
                role="img"
                aria-label={`Note : ${Number(rating) || 0} sur 5`}
            >
                <span aria-hidden="true" className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            key={star}
                            className={`h-5 w-5 ${
                                star <= Number(rating)
                                    ? 'fill-current text-yellow-400'
                                    : 'text-muted-foreground'
                            }`}
                        />
                    ))}
                </span>
            </div>
        )
    }

    return (
        <>
            <Head
                title={product.name}
                meta={{
                    description: seo.description,
                    keywords: `${product.category?.name}, cosmétiques, beauté, luxe, Abidjan, ${product.name}`,
                    'og:type': 'product',
                    'og:site_name': 'Beauty Shop',
                    'og:title': product.name,
                    'og:description': seo.description,
                    'og:url': seo.url,
                    ...(seo.image ? { 'og:image': seo.image } : {}),
                }}
            >
                <link rel="canonical" href={seo.url} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(structuredProduct).replace(/</g, '\\u003c'),
                    }}
                />
            </Head>

            <main className="min-h-screen bg-muted/30">
                <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">

                    {/* Retour */}
                    <Button
                        variant="outline"
                        asChild
                        className="mb-8 group"
                    >
                        <Link
                            href={route(
                                'products.index'
                            )}
                            className="flex items-center gap-2"
                        >
                            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                            Retour aux produits
                        </Link>
                    </Button>

                    {/* Produit */}
                    <article className="overflow-hidden border-primary/10 shadow-sm">
                        <div className="grid md:grid-cols-2">

                            {/* Image */}
                            <div className="space-y-3">
                            <div className="relative aspect-square min-h-[320px] overflow-hidden bg-muted sm:min-h-[400px]">
                                {selectedImage ? (
                                    <img
                                        src={`/storage/${selectedImage}`}
                                        alt={
                                            product.name
                                        }
                                        width="900"
                                        height="900"
                                        fetchPriority="high"
                                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full min-h-[400px] items-center justify-center text-muted-foreground">
                                        Aucune image
                                    </div>
                                )}
                                <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
                            </div>
                            {productImages.length > 1 && (
                                <div className="flex gap-3 overflow-x-auto pb-1" role="group" aria-label="Images du produit">
                                    {productImages.map((image, index) => (
                                        <button
                                            key={image}
                                            type="button"
                                            onClick={() => setSelectedImage(image)}
                                            aria-label={`Afficher l’image ${index + 1} sur ${productImages.length}`}
                                            aria-pressed={selectedImage === image}
                                            className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-20 sm:w-20 ${selectedImage === image ? 'border-primary' : 'border-transparent'}`}
                                        >
                                            <img
                                                src={`/storage/${image}`}
                                                alt=""
                                                width="160"
                                                height="160"
                                                loading="lazy"
                                                decoding="async"
                                                className="h-full w-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                            </div>

                            {/* Informations */}
                            <CardContent className="flex flex-col justify-center p-8 lg:p-12">

                                <div className="mb-6 flex items-start justify-between gap-4">

                                    <Badge
                                        variant="outline"
                                        className="w-fit px-3 py-0.5 text-xs font-medium border-primary/30 text-primary bg-primary/5"
                                    >
                                        {
                                            product
                                                .category
                                                ?.name
                                        }
                                    </Badge>

                                    {user && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            onClick={
                                                toggleFavorite
                                            }
                                            disabled={
                                                isLoadingFavorite
                                            }
                                            title={
                                                favorite
                                                    ? 'Retirer des favoris'
                                                    : 'Ajouter aux favoris'
                                            }
                                            aria-label={
                                                favorite
                                                    ? 'Retirer des favoris'
                                                    : 'Ajouter aux favoris'
                                            }
                                            className="rounded-full shadow-sm transition-all hover:scale-110"
                                        >
                                            <Heart
                                                className={`h-5 w-5 transition-colors ${
                                                    favorite
                                                        ? 'fill-current text-destructive'
                                                        : 'text-muted-foreground'
                                                }`}
                                            />
                                        </Button>
                                    )}

                                </div>

                                <h1 className="text-3xl font-heading font-extrabold tracking-tight sm:text-4xl">
                                    {product.name}
                                </h1>

                                <div className="mt-4 flex items-center gap-4">
                                    <div className="flex items-center gap-1">
                                        {renderStars(
                                            averageRating
                                        )}
                                        <span className="ml-2 text-sm font-bold">
                                            {averageRating > 0
                                                ? averageRating
                                                : '0.0'}
                                        </span>
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        ({reviewCount} avis)
                                    </span>
                                </div>

                                <p className="mt-6 text-4xl font-extrabold text-foreground">
                                    {Number(
                                        product.price
                                    ).toLocaleString(
                                        'fr-FR'
                                    )}{' '}
                                    FCFA
                                </p>

                                <div className="mt-6 flex items-center gap-3">
                                    {isAvailable ? (
                                        <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                                            En stock
                                        </Badge>
                                    ) : (
                                        <Badge variant="destructive">
                                            Rupture de stock
                                        </Badge>
                                    )}
                                    <div className="h-4 w-px bg-border" />
                                    <span className="text-sm text-muted-foreground">
                                        {product.stock} unités disponibles
                                    </span>
                                </div>

                                <div className="mt-8">
                                    <div className="flex items-center gap-2 mb-3 text-foreground">
                                        <Sparkles className="h-5 w-5 text-primary" />
                                        <h2 className="text-lg font-heading font-bold">
                                            Description
                                        </h2>
                                    </div>

                                    <p className="leading-relaxed text-muted-foreground italic">
                                        {product.description ||
                                            'Aucune description disponible.'}
                                    </p>
                                </div>

                                <Button
                                    className="mt-8 h-12 w-full px-6 text-base font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] hover:bg-primary/90 sm:mt-10 sm:h-14 sm:w-auto sm:px-10 sm:text-lg"
                                    disabled={
                                        !isAvailable
                                    }
                                    onClick={
                                        handleAddToCart
                                    }
                                >
                                    {isAvailable ? (
                                        <>
                                            <ShoppingCart className="mr-2 h-5 w-5" />
                                            Ajouter au panier
                                        </>
                                    ) : (
                                        'Produit indisponible'
                                    )}
                                </Button>
                                {cartMessage && (
                                    <div
                                        role="status"
                                        aria-live="polite"
                                        className="mt-4 flex flex-col gap-2 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-foreground sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <span>{cartMessage}</span>
                                        <Link
                                            href={route('cart.index')}
                                            className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
                                        >
                                            Voir mon panier
                                        </Link>
                                    </div>
                                )}
                            </CardContent>
                        </div>
                    </article>

                    {relatedProducts.length > 0 && (
                        <section aria-labelledby="related-products-heading" className="mt-12">
                            <div className="mb-6">
                                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                                    À découvrir aussi
                                </p>
                                <h2 id="related-products-heading" className="mt-2 font-heading text-2xl text-[#2d1b12] sm:text-3xl">
                                    Dans la même collection
                                </h2>
                            </div>
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
                                {relatedProducts.map((relatedProduct) => (
                                    <article key={relatedProduct.id} className="overflow-hidden rounded-2xl border border-primary/10 bg-background shadow-sm transition-shadow hover:shadow-lg">
                                        <Link href={route('products.show', relatedProduct.slug)} className="block">
                                            {relatedProduct.image ? (
                                                <img
                                                    src={`/storage/${relatedProduct.image}`}
                                                    alt={relatedProduct.name}
                                                    width="600"
                                                    height="600"
                                                    loading="lazy"
                                                    decoding="async"
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="aspect-square w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex aspect-square items-center justify-center bg-primary/5 text-sm text-muted-foreground">
                                                    Image bientôt disponible
                                                </div>
                                            )}
                                            <div className="space-y-2 p-4">
                                                <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-foreground sm:text-base">
                                                    {relatedProduct.name}
                                                </h3>
                                                <p className="font-bold text-foreground">
                                                    {Number(relatedProduct.price).toLocaleString('fr-FR')} FCFA
                                                </p>
                                            </div>
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Avis */}
                    <div className="mt-16">

                        <Card className="border-primary/10">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-2xl">
                                    <Star className="h-6 w-6 text-primary" />
                                    Avis clients
                                </CardTitle>
                            </CardHeader>

                            <CardContent>

                                {/* Formulaire */}
                                {user && canReview && (
                                    <div className="mb-12 rounded-2xl border bg-muted/30 p-6">

                                        <div className="flex items-center gap-2 mb-4">
                                            <Sparkles className="h-5 w-5 text-primary" />
                                            <h3 className="text-lg font-bold">
                                                Donnez votre avis
                                            </h3>
                                        </div>

                                        <p className="mt-1 text-sm text-muted-foreground mb-6">
                                            Votre commande a été
                                            livrée. Vous pouvez
                                            maintenant évaluer ce
                                            produit.
                                        </p>

                                        <form
                                            onSubmit={
                                                submitReview
                                            }
                                            className="space-y-6"
                                        >

                                            <fieldset className="space-y-3">
                                                <legend className="mb-2 text-sm font-medium">
                                                    Votre note
                                                </legend>

                                                {renderStars(
                                                    selectedRating,
                                                    true
                                                )}

                                                {reviewForm.errors.rating && (
                                                    <p id="review-rating-error" role="alert" className="mt-2 text-sm text-destructive">
                                                        {
                                                            reviewForm
                                                                .errors
                                                                .rating
                                                        }
                                                    </p>
                                                )}
                                            </fieldset>

                                            <div className="space-y-3">
                                                <label
                                                    htmlFor="review-comment"
                                                    className="mb-2 block text-sm font-medium"
                                                >
                                                    Votre commentaire
                                                </label>

                                                <Textarea
                                                    id="review-comment"
                                                    value={
                                                        reviewForm
                                                            .data
                                                            .comment
                                                        }
                                                    onChange={(
                                                        event
                                                        ) =>
                                                        reviewForm.setData(
                                                            'comment',
                                                            event
                                                                .target
                                                                .value
                                                        )
                                                    }
                                                    placeholder="Partagez votre expérience avec ce produit..."
                                                    rows={4}
                                                    aria-invalid={Boolean(reviewForm.errors.comment)}
                                                    aria-describedby={reviewForm.errors.comment ? 'review-comment-error' : undefined}
                                                    className="bg-background"
                                                />

                                                {reviewForm
                                                    .errors
                                                    .comment && (
                                                    <p id="review-comment-error" role="alert" className="mt-2 text-sm text-destructive">
                                                        {
                                                            reviewForm
                                                                .errors
                                                                .comment
                                                        }
                                                    </p>
                                                )}
                                            </div>

                                            <Button
                                                type="submit"
                                                disabled={
                                                    reviewForm.processing ||
                                                    selectedRating ===
                                                        0
                                                }
                                                className="min-h-11 px-8 font-bold"
                                                >
                                                {reviewForm.processing
                                                    ? 'Publication...'
                                                    : 'Publier mon avis'}
                                            </Button>
                                        </form>
                                    </div>
                                )}

                                {/* Déjà évalué */}
                                {userReview && (
                                    <div className="mb-12 rounded-2xl border bg-muted/30 p-6">

                                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                                            <div className="space-y-1">
                                                <h3 className="font-bold">
                                                    Votre avis
                                                </h3>

                                                <div className="mt-2">
                                                    {renderStars(
                                                        userReview.rating
                                                        )}
                                                </div>
                                            </div>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() =>
                                                    deleteReview(
                                                        userReview.id
                                                    )
                                                }
                                                className="min-h-11 rounded-lg"
                                                >
                                                <Trash2 className="h-4 w-4 mr-2 text-destructive" />
                                                Supprimer
                                                </Button>
                                        </div>

                                        {userReview.comment && (
                                            <p className="mt-4 leading-relaxed text-muted-foreground italic">
                                                {
                                                    userReview.comment
                                                }
                                            </p>
                                        )}

                                    </div>
                                )}

                                {/* Aucun avis */}
                                {reviews.length === 0 ? (
                                    <div className="py-16 text-center">
                                        <Star className="mx-auto h-12 w-12 text-muted-foreground" />

                                        <h3 className="mt-4 text-xl font-bold">
                                            Aucun avis pour le moment
                                        </h3>

                                        <p className="mt-2 text-muted-foreground">
                                            Soyez la première personne à donner votre avis sur ce produit.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-8">

                                        {reviews.map(
                                            (review) => (
                                                <article
                                                    key={
                                                        review.id
                                                    }
                                                    className="border-b pb-8 last:border-0 last:pb-0"
                                                >

                                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                                                        <div className="space-y-1">
                                                            <p className="font-bold text-lg">
                                                                {
                                                                    review
                                                                        .user
                                                                        ?.name
                                                                }
                                                            </p>

                                                            <div className="mt-1">
                                                                {renderStars(
                                                                    review.rating
                                                                )}
                                                                </div>
                                                        </div>

                                                        <p className="text-sm text-muted-foreground">
                                                            {new Date(
                                                                review.created_at
                                                            ).toLocaleDateString(
                                                                'fr-FR',
                                                                {
                                                                    day: '2-digit',
                                                                    month: 'long',
                                                                    year: 'numeric',
                                                                }
                                                            )}
                                                            </p>
                                                    </div>

                                                    {review.comment && (
                                                        <p className="mt-4 leading-relaxed text-muted-foreground italic">
                                                            {
                                                                review.comment
                                                            }
                                                        </p>
                                                    )}

                                                </article>
                                            )
                                        )}

                                    </div>
                                )}

                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </>
    )
}

Show.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
