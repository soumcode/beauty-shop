import { Head, Link } from '@inertiajs/react'
import { ArrowLeft, FileDown, Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'

const formatAmount = (amount) =>
    `${Number(amount).toLocaleString('fr-FR')} FCFA`

const orderStatusLabels = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    preparing: 'En préparation',
    ready: 'Prête',
    assigned: 'Livreur affecté',
    out_for_delivery: 'En cours de livraison',
    delivered: 'Livrée',
    cancelled: 'Annulée',
}

const paymentStatusLabels = {
    pending: 'En attente',
    paid: 'Payé',
    failed: 'Échec',
}

const paymentMethodLabels = {
    cash_on_delivery: 'Paiement à la livraison',
    online: 'Paiement en ligne',
}

export default function Receipt({ order }) {
    return (
        <>
            <Head title={`Reçu de commande #${order.id}`} />

            <main className="mx-auto max-w-3xl px-4 py-8 print:max-w-none print:px-0 print:py-0">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
                    <Button variant="ghost" asChild className="min-h-11">
                        <Link href={route('client.orders.show', order.id)}>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour à la commande
                        </Link>
                    </Button>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button variant="outline" asChild className="min-h-11">
                            <a
                                href={route('client.orders.receipt.download', order.id)}
                                download
                            >
                                <FileDown className="mr-2 h-4 w-4" />
                                Télécharger le PDF
                            </a>
                        </Button>
                        <Button onClick={() => window.print()} className="min-h-11">
                            <Printer className="mr-2 h-4 w-4" />
                            Imprimer
                        </Button>
                    </div>
                </div>

                <article className="rounded-lg border bg-background p-6 shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
                    <header className="flex flex-col gap-2 border-b pb-6 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                                Beauty Shop
                            </p>
                            <h1 className="mt-2 text-3xl font-bold">
                                Reçu de commande
                            </h1>
                        </div>
                        <div className="text-left sm:text-right">
                            <p className="font-semibold">Commande #{order.id}</p>
                            <p className="text-sm text-muted-foreground">
                                {new Date(order.created_at).toLocaleDateString('fr-FR', {
                                    day: '2-digit',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </p>
                        </div>
                    </header>

                    <section className="grid gap-6 border-b py-6 sm:grid-cols-2">
                        <div>
                            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                                Livraison
                            </h2>
                            <p className="mt-2 font-medium">{order.delivery_name}</p>
                            <p className="text-sm">{order.delivery_phone}</p>
                            <p className="mt-1 text-sm">
                                {order.delivery_address}, {order.delivery_quartier},{' '}
                                {order.delivery_commune}, {order.delivery_city}
                            </p>
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                                Paiement
                            </h2>
                            <p className="mt-2">
                                Méthode : {paymentMethodLabels[order.payment_method] ?? order.payment_method}
                            </p>
                            <p className="text-sm">
                                Paiement : {paymentStatusLabels[order.payment_status] ?? order.payment_status}
                            </p>
                            <p className="text-sm">
                                Commande : {orderStatusLabels[order.status] ?? order.status}
                            </p>
                        </div>
                    </section>

                    <div className="overflow-x-auto py-6">
                        <table className="w-full min-w-[30rem] text-left text-sm">
                            <thead>
                                <tr className="border-b text-muted-foreground">
                                    <th scope="col" className="pb-3 pr-4 font-medium">Produit</th>
                                    <th scope="col" className="pb-3 px-2 text-right font-medium">Qté</th>
                                    <th scope="col" className="pb-3 px-2 text-right font-medium">Prix unitaire</th>
                                    <th scope="col" className="pb-3 pl-2 text-right font-medium">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.items?.map((item) => (
                                    <tr key={item.id} className="border-b last:border-0">
                                        <td className="py-3 pr-4">
                                            {item.product?.name ?? 'Produit'}
                                        </td>
                                        <td className="px-2 py-3 text-right">{item.quantity}</td>
                                        <td className="px-2 py-3 text-right">
                                            {formatAmount(item.unit_price)}
                                        </td>
                                        <td className="py-3 pl-2 text-right font-medium">
                                            {formatAmount(item.total)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <dl className="ml-auto flex w-full max-w-sm flex-col gap-3 border-t pt-5 text-sm">
                        <div className="flex justify-between gap-4">
                            <dt>Sous-total</dt>
                            <dd>{formatAmount(order.subtotal)}</dd>
                        </div>
                        {Number(order.discount_amount) > 0 && (
                            <div className="flex justify-between gap-4">
                                <dt>Remise</dt>
                                <dd>- {formatAmount(order.discount_amount)}</dd>
                            </div>
                        )}
                        <div className="flex justify-between gap-4">
                            <dt>Livraison</dt>
                            <dd>{formatAmount(order.delivery_fee)}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-t pt-3 text-base font-bold">
                            <dt>Total</dt>
                            <dd>{formatAmount(order.total)}</dd>
                        </div>
                    </dl>
                </article>
            </main>
        </>
    )
}
