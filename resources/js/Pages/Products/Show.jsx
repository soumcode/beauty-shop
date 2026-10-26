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

import { useState } from 'react'

import PublicLayout from '@/layouts/PublicLayout'

import {
    Card,
    CardContent,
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
}) {
    const { auth } = usePage().props
    const user = auth?.user

    const { addToCart } = useCart()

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

    const reviewForm = useForm({
        rating: 0,
        comment: '',
    })

    const handleAddToCart = () => {
        addToCart(product)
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
        return (
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(
                    (star) => (
                        <button
                            key={star}
                            type={
                                interactive
                                    ? 'button'
                                    : undefined
                            }
                            disabled={
                                !interactive
                            }
                            onClick={
                                interactive
                                    ? () =>
                                          handleRatingClick(
                                              star
                                          )
                                    : undefined
                            }
                            className={
                                interactive
                                    ? 'rounded-sm transition hover:scale-110'
                                    : 'cursor-default'
                            }
                            aria-label={
                                interactive
                                    ? `${star} étoile${
                                          star > 1
                                              ? 's'
                                              : ''
                                      }`
                                    : undefined
                            }
                        >
                            <Star
                                className={`h-5 w-5 ${
                                    star <=
                                    Number(rating)
                                        ? 'fill-current text-yellow-400'
                                        : 'text-muted-foreground'
                                }`}
                            />
                        </button>
                    )
                )}
            </div>
        )
    }

    return (
        <>
            <Head
                title={`${product.name} - Beauty Shop`}
                meta={{
                    description: product.description || `Découvrez ${product.name}, disponible chez Beauty Shop. Livraison rapide à Abidjan.`,
                    keywords: `${product.category?.name}, cosmétiques, beauté, luxe, Abidjan, ${product.name}`,
                }}
            />

            <main className="min-h-screen bg-muted/30">
                <div className="mx-auto max-w-6xl px-6 py-10">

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
                            <div className="relative min-h-[400px] bg-muted overflow-hidden">
                                {product.image ? (
                                    <img
                                        src={`/storage/${product.image}`}
                                        alt={
                                            product.name
                                        }
                                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full min-h-[400px] items-center justify-center text-muted-foreground">
                                        Aucune image
                                    </div>
                                )}
                                <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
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

                                <h1 className="text-4xl font-extrabold tracking-tight">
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
                                        <h2 className="text-lg font-bold">
                                            Description
                                        </h2>
                                    </div>

                                    <p className="leading-relaxed text-muted-foreground italic">
                                        {product.description ||
                                            'Aucune description disponible.'}
                                    </p>
                                </div>

                                <Button
                                    className="mt-10 w-full md:w-auto h-14 px-10 text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105"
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
                            </CardContent>
                        </div>
                    </article>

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

                                            <div className="space-y-3">
                                                <p className="mb-2 text-sm font-medium">
                                                    Votre note
                                                </p>

                                                {renderStars(
                                                    selectedRating,
                                                    true
                                                )}

                                                {reviewForm.errors.rating && (
                                                    <p className="mt-2 text-sm text-destructive">
                                                        {
                                                            reviewForm
                                                                .errors
                                                                .rating
                                                        }
                                                    </p>
                                                )}
                                            </div>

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
                                                    className="bg-background"
                                                />

                                                {reviewForm
                                                    .errors
                                                    .comment && (
                                                    <p className="mt-2 text-sm text-destructive">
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
                                                className="px-8 font-bold"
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
                                                size="sm"
                                                onClick={() =>
                                                    deleteReview(
                                                        userReview.id
                                                    )
                                                }
                                                className="rounded-lg"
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
                                            Soyez le premier à
                                            doner votre avis
                                            sur ce produit.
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
}-all hover:scale-110"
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

                                <h1 className="text-4xl font-extrabold tracking-tight">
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
                                        <h2 className="text-lg font-bold">
                                            Description
                                        </h2>
                                    </div>

                                    <p className="leading-relaxed text-muted-foreground italic">
                                        {product.description ||
                                            'Aucune description disponible.'}
                                    </p>
                                </div>

                                <Button
                                    className="mt-10 w-full md:w-auto h-14 px-10 text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105"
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
                            </CardContent>
                        </div>
                    </Card>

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
                                        </Cdiv>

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

                                            <div className="space-y-3">
                                                <p className="mb-2 text-sm font-medium">
                                                    Votre note
                                                </p>

                                                {renderStars(
                                                    selectedRating,
                                                    true
                                                )}

                                                {reviewForm.errors.rating && (
                                                    <p className="mt-2 text-sm text-destructive">
                                                                {
                                                                    reviewForm
                                                                    .errors
                                                                    .rating
                                                                }
                                                    </p>
                                                )}
                                            </div>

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
                                                    className="bg-background"
                                                />

                                                {reviewForm
                                                    .errors
                                                    .comment && (
                                                    <p className="mt-2 text-sm text-destructive">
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
                                                className="px-8 font-bold"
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
                                                    </Cdiv>
                                                </div>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    deleteReview(
                                                        userReview.id
                                                    )
                                                }
                                                className="rounded-lg"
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
                                            Soyez le premier à
                                            doner votre avis
                                            sur ce produit.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-8">

                                        {reviews.map(
                                            (review) => (
                                                <div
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

                                                </div>
                                            )
                                        )}

                                    </div>
                                )}

                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    )
}

Show.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
