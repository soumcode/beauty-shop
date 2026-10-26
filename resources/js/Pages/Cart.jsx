import { Link } from '@inertiajs/react'
import PublicLayout from '@/layouts/PublicLayout'

import {
    AlertTriangle,
    Minus,
    Plus,
    Trash2,
    ShoppingBag,
    ArrowLeft,
} from 'lucide-react'

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

import { useCart } from '@/contexts/CartContext'

export default function Cart() {
    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        getCartTotal,
    } = useCart()

    const total = getCartTotal()

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-muted/30 p-4 sm:p-6">
                <div className="mx-auto max-w-4xl">
                    <Card className="border-primary/10">
                        <CardContent className="py-20 text-center">
                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <ShoppingBag className="h-10 w-10" />
                            </div>
                            <h1 className="text-3xl font-bold">
                                Votre panier est vide
                            </h1>
                            <p className="mt-3 text-lg text-muted-foreground max-w-md mx-auto">
                                Votre sélection d'exception attend d'être découverte.
                            </p>
                            <Button
                                asChild
                                className="mt-8 h-12 px-8 text-lg font-semibold shadow-lg shadow-primary/20"
                            >
                                <Link
                                    href={route(
                                        'products.index'
                                    )}
                                >
                                    Explorer la collection
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-muted/30 p-4 sm:p-6">
            <div className="mx-auto max-w-6xl">
                {/* En-tête */}
                <div className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <Button variant="ghost" size="sm" asChild className="px-0 hover:bg-transparent text-muted-foreground hover:text-primary transition-colors">
                            <Link href={route('products.index')} className="flex items-center gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                Retour aux produits
                            </Link>
                        </Button>
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight">
                        Mon <span className="text-primary">Panier</span>
                    </h1>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Vérifiez vos produits avant de finaliser votre commande.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Produits */}
                    <div className="space-y-6 lg:col-span-2">
                        {cartItems.map((item) => {
                            const stock = Number(item.stock) || 0
                            const quantity = Number(item.quantity) || 0
                            const isAtStockLimit = quantity >= stock
                            const isOutOfStock = stock <= 0

                            return (
                                <Card key={item.id} className="overflow-hidden border-primary/10 transition-all hover:shadow-md">
                                    <CardContent className="p-5">
                                        <div className="flex flex-col gap-6 sm:flex-row">
                                            {/* Image */}
                                            <div className="h-32 w-32 shrink-0 overflow-hidden rounded-xl bg-muted shadow-inner">
                                                {item.image ? (
                                                    <img
                                                        src={`/storage/${item.image}`}
                                                        alt={item.name}
                                                        width="128"
                                                        height="128"
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                                                        Pas d'image
                                                    </div>
                                                )}
                                            </div>

                                            {/* Informations */}
                                            <div className="flex flex-1 flex-col justify-between">
                                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                    <div>
                                                        <h2 className="text-xl font-bold leading-tight">{item.name}</h2>
                                                        <p className="mt-1 text-lg font-semibold text-primary">
                                                            {Number(item.price).toLocaleString('fr-FR')} FCFA
                                                        </p>
                                                    </div>
                                                    <p className="text-xl font-extrabold">
                                                        {(Number(item.price) * quantity).toLocaleString('fr-FR')} FCFA
                                                    </p>
                                                </div>

                                                {/* Stock & Quantité */}
                                                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                                                    <div className="flex items-center gap-3">
                                                        {isOutOfStock ? (
                                                            <Badge variant="destructive">Rupture de stock</Badge>
                                                        ) : isAtStockLimit ? (
                                                            <Badge variant="secondary">Stock maximum atteint</Badge>
                                                        ) : (
                                                            <p className="text-sm text-muted-foreground">
                                                                Stock disponible : {stock}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="flex items-center gap-3">
                                                        <div className="flex items-center rounded-lg border bg-background p-1">
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-11 w-11"
                                                                onClick={() => decreaseQuantity(item.id)}
                                                                aria-label={`Diminuer la quantité de ${item.name}`}
                                                            >
                                                                <Minus className="h-4 w-4" />
                                                            </Button>
                                                            <span className="w-10 text-center font-bold text-sm">
                                                                {quantity}
                                                            </span>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-11 w-11"
                                                                onClick={() => increaseQuantity(item.id)}
                                                                disabled={isAtStockLimit || isOutOfStock}
                                                                aria-label={`Augmenter la quantité de ${item.name}`}
                                                            >
                                                                <Plus className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            className="min-h-11 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                            onClick={() => removeFromCart(item.id)}
                                                            aria-label={`Supprimer ${item.name} du panier`}
                                                        >
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Supprimer
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>

                    {/* Résumé */}
                    <Card className="h-fit border-primary/20 shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold">Résumé de commande</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Sous-total</span>
                                    <span className="font-medium">
                                        {total.toLocaleString('fr-FR')} FCFA
                                    </span>
                                </div>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Livraison</span>
                                    <span className="font-medium">À calculer</span>
                                </div>
                                <div className="border-t pt-3 flex justify-between text-2xl font-extrabold">
                                    <span>Total</span>
                                    <span className="text-primary">
                                        {total.toLocaleString('fr-FR')} FCFA
                                    </span>
                                </div>
                            </div>

                            {cartItems.some((item) => Number(item.stock) <= 0) && (
                                <div className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
                                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                                    <p className="text-destructive font-medium">
                                        Un produit de votre panier n'est plus disponible.
                                    </p>
                                </div>
                            )}

                            <div className="space-y-3">
                                <Button
                                    asChild
                                    className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105"
                                    disabled={
                                        cartItems.some(
                                            (item) =>
                                                Number(item.stock) <= 0 ||
                                                Number(item.quantity) > Number(item.stock)
                                        )
                                    }
                                >
                                    <Link href={route('checkout')}>
                                        Passer la commande
                                    </Link>
                                </Button>
                                <Button
                                    variant="outline"
                                    asChild
                                    className="w-full h-12 font-semibold"
                                >
                                    <Link href={route('products.index')}>
                                        Continuer mes achats
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

Cart.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
