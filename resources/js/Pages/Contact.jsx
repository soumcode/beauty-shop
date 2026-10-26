import { Head, Link } from '@inertiajs/react'
import { MessageCircle, ShoppingBag } from 'lucide-react'
import PublicLayout from '@/layouts/PublicLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Contact({ whatsappPhone }) {
    return (
        <>
            <Head
                title="Contact - Beauty Shop"
                meta={{
                    description: 'Contactez Beauty Shop à Abidjan pour vos questions sur les produits, les commandes et la livraison.',
                }}
            />
            <main className="mx-auto min-h-[60vh] max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                        Beauty Shop · Abidjan
                    </p>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                        Contactez-nous
                    </h1>
                    <p className="mt-4 text-muted-foreground">
                        Une question sur un produit, une commande ou la livraison ?
                        Notre équipe est là pour vous aider.
                    </p>
                </div>

                <Card className="mx-auto mt-8 max-w-xl">
                    <CardHeader>
                        <CardTitle>Notre équipe</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center gap-5 text-center">
                        <MessageCircle className="h-10 w-10 text-primary" aria-hidden="true" />
                        {whatsappPhone ? (
                            <Button asChild className="min-h-11 w-full sm:w-auto">
                                <a
                                    href={`https://wa.me/${whatsappPhone}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                                    Nous écrire sur WhatsApp
                                </a>
                            </Button>
                        ) : (
                            <p role="status" className="text-sm text-muted-foreground">
                                Le contact WhatsApp sera disponible prochainement.
                            </p>
                        )}
                        <Button asChild variant="outline" className="min-h-11 w-full sm:w-auto">
                            <Link href={route('products.index')}>
                                <ShoppingBag className="mr-2 h-4 w-4" aria-hidden="true" />
                                Découvrir les produits
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
}

Contact.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
