import { Head, Link, router } from '@inertiajs/react'
import {
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    CreditCard,
    MapPin,
    Package,
    Phone,
    User,
    Truck,
    Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'

const statusLabels = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    preparing: 'En préparation',
    ready: 'Prête',
    assigned: 'Livreur affecté',
    out_for_delivery: 'En cours de livraison',
    delivered: 'Livrée',
    cancelled: 'Annulée',
}

const statusVariants = {
    pending: 'secondary',
    confirmed: 'default',
    preparing: 'default',
    ready: 'default',
    assigned: 'secondary',
    out_for_delivery: 'default',
    delivered: 'default',
    cancelled: 'destructive',
}

const paymentMethodLabels = {
    cash_on_delivery: 'Paiement à la livraison',
    online: 'Paiement en ligne',
}

const paymentProviderLabels = {
    wave_ci: 'Wave',
    orange_money_ci: 'Orange Money',
    mtn_money_ci: 'MTN Money',
}

const paymentStatusLabels = {
    pending: 'En attente',
    paid: 'Payé',
    failed: 'Échec',
}

const paymentStatusVariants = {
    pending: 'secondary',
    paid: 'default',
    failed: 'destructive',
}

export default function Show({ order }) {
    const handleCancel = () => {
        const confirmed = window.confirm(
            'Êtes-vous sûr de vouloir annuler cette commande ?'
        )

        if (!confirmed) {
            return
        }

        router.patch(route('client.orders.cancel', order.id))
    }

    return (
        <AppLayout>
            <Head title={`Commande #${order.id}`} />

            <div className="container mx-auto space-y-6 px-4 py-6">
                {/* En-tête */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
                            <Link href={route('client.orders.index')}>
                                <ArrowLeft className="h-5 w-5" />
                            </Link>
                        </Button>

                        <div className="space-y-1">
                            <h1 className="text-3xl font-extrabold tracking-tight">
                                Commande <span className="text-primary">#{order.id}</span>
                            </h1>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CalendarDays className="h-4 w-4" />
                                <span>
                                    {new Date(
                                        order.created_at
                                    ).toLocaleDateString('fr-FR', {
                                        day: '2-digit',
                                        month: 'long',
                                        year: 'numeric',
                                    })}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button variant="outline" asChild className="min-h-11">
                            <Link href={route('client.orders.receipt', order.id)}>
                                Reçu
                            </Link>
                        </Button>
                        <Badge
                            variant={
                                statusVariants[order.status] || 'secondary'
                            }
                            className="px-3 py-1 text-sm font-bold"
                        >
                            {statusLabels[order.status] || order.status}
                        </Badge>

                        {order.status === 'pending' && (
                            <Button
                                variant="destructive"
                                onClick={handleCancel}
                                className="px-4 py-1 text-sm font-semibold"
                            >
                                Annuler la commande
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Colonne Principale */}
                    <div className="space-y-8 lg:col-span-2">
                        {/* Produits */}
                        <Card className="border-primary/10 shadow-sm">
                            <CardHeader className="bg-muted/30 border-b">
                                <CardTitle className="flex items-center gap-2 text-xl font-bold">
                                    <Package className="h-5 w-5 text-primary" />
                                    Produits commandés
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="p-6">
                                <div className="divide-y">
                                    {order.items?.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex gap-4 py-6 first:pt-0 last:pb-0 group"
                                        >
                                            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border bg-muted shadow-inner transition-transform group-hover:scale-105">
                                                {item.product?.image ? (
                                                    <img
                                                        src={`/storage/${item.product.image}`}
                                                        alt={
                                                            item.product.name
                                                        }
                                                        width="96"
                                                        height="96"
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center">
                                                        <Package className="h-8 w-8 text-muted-foreground" />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1 flex flex-col justify-center">
                                                <div className="flex items-center justify-between gap-2">
                                                    <h3 className="font-bold text-lg leading-tight">
                                                        {item.product?.name || 'Produit'}
                                                    </h3>
                                                    <p className="font-extrabold text-foreground">
                                                        {Number(
                                                            item.total
                                                        ).toLocaleString('fr-FR')} FCFA
                                                    </p>
                                                </div>
                                                <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        Quantité : <span className="font-medium text-foreground">{item.quantity}</span>
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        Prix unitaire : <span className="font-medium text-foreground">{Number(item.unit_price).toLocaleString('fr-FR')} FCFA</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Suivi de la commande */}
                        <Card className="border-primary/10 shadow-sm">
                            <CardHeader className="bg-muted/30 border-b">
                                <CardTitle className="flex items-center gap-2 text-xl font-bold">
                                    <Truck className="h-5 w-5 text-primary" />
                                    Suivi de la commande
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="p-6">
                                {order.statusHistories?.length > 0 ? (
                                    <div className="space-y-0">
                                        {order.statusHistories.map(
                                            (history, index) => {
                                                const isLast =
                                                    index ===
                                                    order.statusHistories
                                                        .length -
                                                        1

                                                return (
                                                    <div
                                                        key={history.id}
                                                        className="relative flex gap-6"
                                                    >
                                                        {!isLast && (
                                                            <div className="absolute left-[15px] top-8 h-full w-px bg-border" />
                                                        )}

                                                        <div
                                                            className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                                                                history.status ===
                                                                order.status
                                                                    ? 'bg-primary text-primary-foreground ring-4 ring-primary/20 scale-110'
                                                                    : 'bg-muted text-muted-foreground'
                                                            }`}
                                                        >
                                                            <CheckCircle2 className="h-4 w-4" />
                                                        </div>

                                                        <div className="pb-10">
                                                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                                                <p className="font-bold text-lg">
                                                                    {statusLabels[
                                                                        history
                                                                            .status
                                                                    ] ||
                                                                        history.status}
                                                                </p>

                                                                {history.status ===
                                                                    order.status && (
                                                                    <Badge
                                                                        variant="secondary"
                                                                        className="w-fit px-2 py-0 text-[10px] uppercase font-bold tracking-wider"
                                                                        >
                                                                        Statut actuel
                                                                        </Badge>
                                                                )}
                                                            </div>

                                                            {history.comment && (
                                                                <p className="mt-2 text-sm text-muted-foreground italic">
                                                                    {
                                                                        history.comment
                                                                    }
                                                                </p>
                                                            )}

                                                            <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                                                                <CalendarDays className="h-3 w-3" />
                                                                {new Date(
                                                                    history.created_at
                                                                ).toLocaleString(
                                                                    'fr-FR',
                                                                    {
                                                                        day: '2-digit',
                                                                        month: 'long',
                                                                        year: 'numeric',
                                                                        hour: '2-digit',
                                                                        minute: '2-digit',
                                                                    }
                                                                )}
                                                                {history.changedBy
                                                                    ?.name && (
                                                                    <>
                                                                        <span>•</span>
                                                                        <span>Modifié par {history.changedBy.name}</span>
                                                                    </>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            }
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground text-center py-8">
                                        Aucun historique disponible pour cette
                                        commande.
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Colonne Latérale */}
                    <div className="space-y-6">
                        {/* Livraison */}
                        <Card className="border-primary/10 shadow-sm">
                            <CardHeader className="bg-muted/30 border-b">
                                <CardTitle className="flex items-center gap-2 text-lg font-bold">
                                    <MapPin className="h-5 w-5 text-primary" />
                                    Livraison
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="p-6 space-y-4">
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <User className="h-5 w-5 shrink-0 text-muted-foreground" />
                                        <div className="flex flex-col">
                                            <span className="text-xs text-muted-foreground uppercase font-semibold">Destinataire</span>
                                            <span className="font-bold">{order.delivery_name}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Phone className="h-5 w-5 shrink-0 text-muted-foreground" />
                                        <div className="flex flex-col">
                                            <span className="text-xs text-muted-foreground uppercase font-semibold">Téléphone</span>
                                            <span className="font-medium">{order.delivery_phone}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 shrink-0 text-muted-foreground" />
                                        <div className="flex flex-col">
                                            <span className="text-xs text-muted-foreground uppercase font-semibold">Adresse</span>
                                            <span className="text-sm leading-relaxed">
                                                {order.delivery_city}, {order.delivery_commune}<br />
                                                {order.delivery_quartier}<br />
                                                {order.delivery_address}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {order.delivery && (
                                    <div className="mt-6 pt-6 border-t">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-sm font-medium text-muted-foreground">Statut Livraison</span>
                                            <Badge variant="secondary" className="font-bold">
                                                {order.delivery.status === 'assigned' && 'Livreur affecté'}
                                                {order.delivery.status === 'picked_up' && 'Colis récupéré'}
                                                {order.delivery.status === 'out_for_delivery' && 'En cours de livraison'}
                                                {order.delivery.status === 'delivered' && 'Livrée'}
                                                {order.delivery.status === 'failed' && 'Échec de livraison'}
                                            </Badge>
                                        </div>

                                        {order.delivery.driver && (
                                            <div className="bg-muted/50 p-4 rounded-xl space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                                        {order.delivery.driver.name[0]}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-xs text-muted-foreground uppercase font-semibold">Livreur</span>
                                                        <span className="font-bold">{order.delivery.driver.name}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                                    <span>{order.delivery.driver.phone}</span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="space-y-2 mt-4">
                                            {order.delivery.assigned_at && (
                                                <div className="flex justify-between text-xs text-muted-foreground">
                                                    <span>Affectée le</span>
                                                    <span>{new Date(order.delivery.assigned_at).toLocaleDateString('fr-FR')}</span>
                                                </div>
                                            )}
                                            {order.delivery.delivered_at && (
                                                <div className="flex justify-between text-xs text-muted-foreground">
                                                    <span>Livrée le</span>
                                                    <span>{new Date(order.delivery.delivered_at).toLocaleDateString('fr-FR')}</span>
                                                </div>
                                            )}
                                        </div>

                                        {order.delivery.notes && (
                                            <div className="mt-4 rounded-lg bg-primary/5 p-3 border border-primary/10">
                                                <p className="text-xs font-bold text-primary uppercase mb-1">Note du livreur</p>
                                                <p className="text-sm italic text-muted-foreground">
                                                    {order.delivery.notes}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Paiement */}
                        <Card className="border-primary/10 shadow-sm">
                            <CardHeader className="bg-muted/30 border-b">
                                <CardTitle className="flex items-center gap-2 text-lg font-bold">
                                    <CreditCard className="h-5 w-5 text-primary" />
                                    Paiement
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="p-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Méthode</span>
                                    <span className="text-sm font-bold">{paymentMethodLabels[order.payment_method] || order.payment_method}</span>
                                </div>
                                {order.payment_provider && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">Moyen</span>
                                        <span className="text-sm font-bold">{paymentProviderLabels[order.payment_provider] || order.payment_provider}</span>
                                    </div>
                                )}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Statut</span>
                                    <Badge
                                        variant={
                                            paymentStatusVariants[order.payment_status] || 'secondary'
                                        }
                                        className="font-bold"
                                    >
                                        {paymentStatusLabels[order.payment_status] || order.payment_status}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Résumé Final */}
                        <Card className="border-primary/20 shadow-md">
                            <CardHeader className="bg-muted/30 border-b">
                                <CardTitle className="text-lg font-bold">Détails Financiers</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Sous-total</span>
                                    <span className="font-medium">{Number(order.subtotal).toLocaleString('fr-FR')} FCFA</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Livraison</span>
                                    <span className="font-medium">{Number(order.delivery_fee).toLocaleString('fr-FR')} FCFA</span>
                                </div>
                                <div className="border-t pt-4 flex items-center justify-between">
                                    <span className="text-xl font-bold">Total</span>
                                    <span className="text-2xl font-extrabold text-primary">
                                        {Number(order.total).toLocaleString('fr-FR')} FCFA
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    )
}
