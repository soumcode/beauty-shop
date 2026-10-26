import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/PublicLayout'
import {
    ShoppingBag,
    Sparkles,
    ArrowRight,
    Star,
    Heart,
    Crown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Welcome({ auth }) {
    return (
        <>
            <Head
                title="Beauty Shop - Éclat & Luxe | Cosmétiques Premium à Abidjan"
                meta={{
                    description: "Découvrez Beauty Shop, l'excellence du soin et de la beauté à Abidjan. Produits cosmétiques premium, soins personnalisés et livraison rapide pour révéler votre éclat naturel.",
                    keywords: "beauté, cosmétiques, luxe, Abidjan, soins visage, produits premium, boutique beauté Côte d'Ivoire",
                }}
            />
            <main className="relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">

                {/* Hero Section */}
                <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
                    {/* Decorative Background Elements */}
                    <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
                    <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

                    <div className="relative z-10 max-w-4xl space-y-8">
                        <Badge variant="outline" className="mb-4 inline-flex items-center gap-2 px-4 py-1 text-sm font-medium border-primary/30 text-primary bg-primary/5 animate-fade-in">
                            <Sparkles className="h-3 w-3" />
                            L'excellence du soin et de la beauté
                        </Badge>

                        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                            Révélez votre <span className="text-primary">Éclat Naturel</span>
                        </h1>

                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
                            Une expérience de beauté luxueuse et personnalisée.
                            Découvrez notre sélection exclusive de produits premium
                            livrés directement chez vous à Abidjan.
                        </p>

                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button asChild size="lg" className="h-14 px-8 text-lg font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-105">
                                <Link href={route('products.index')}>
                                    Découvrir la Collection
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold transition-all hover:bg-primary/5">
                                <Link href={route('products.index', { sort: 'top-rated' })}>
                                    Les Incontournables
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-24 px-6 bg-muted/30">
                    <div className="mx-auto max-w-7xl">
                        <div className="text-center mb-16 space-y-4">
                            <h2 className="text-3xl font-bold sm:text-4xl">Pourquoi choisir Beauty Shop ?</h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto">
                                Nous combinons qualité premium, expertise et rapidité pour vous offrir le meilleur de la cosmétique.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-3">
                            {[
                                {
                                    icon: Crown,
                                    title: 'Qualité Premium',
                                    description: 'Une sélection rigoureuse des meilleurs ingrédients et marques mondiales.'
                                },
                                {
                                    icon: Heart,
                                    title: 'Soin Personnalisé',
                                    description: 'Des produits adaptés à chaque type de peau et besoin spécifique.'
                                },
                                {
                                    icon: ShoppingBag,
                                    title: 'Livraison Rapide',
                                    description: 'Livraison express partout à Abidjan pour une beauté sans attente.'
                                },
                            ].map((feature, i) => (
                                <article key={i} className="group relative p-8 rounded-2xl bg-background border border-border transition-all hover:border-primary/50 hover:shadow-xl hover:-translate-y-1">
                                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Trust Section */}
                <section className="py-20 px-6 text-center">
                    <div className="mx-auto max-w-3xl space-y-6">
                        <div className="flex justify-center gap-1 text-primary">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                        </div>
                        <blockquote className="text-3xl font-bold italic">
                            "Une expérience shopping incroyable, des produits authentiques et une livraison ultra rapide."
                        </blockquote>
                        <cite className="text-muted-foreground font-medium not-italic">— Marie K., Cliente Fidèle</cite>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 px-6">
                    <div className="mx-auto max-w-5xl rounded-3xl bg-primary p-12 text-center text-primary-foreground shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white blur-3xl" />
                            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white blur-3xl" />
                        </div>
                        <div className="relative z-10 space-y-8">
                            <h2 className="text-4xl font-bold sm:text-5xl">Prête pour votre transformation ?</h2>
                            <p className="text-lg opacity-90 max-w-2xl mx-auto">
                                Rejoignez des milliers de femmes qui font confiance à Beauty Shop pour leur routine beauté quotidienne.
                            </p>
                            <Button asChild size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold shadow-xl transition-all hover:scale-105">
                                <Link href={route('products.index')}>
                                    Commencer mes achats maintenant
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <footer className="py-12 text-center text-sm text-muted-foreground border-t">
                    © {new Date().getFullYear()} Beauty Shop - L'éclat du luxe à portée de main.
                </footer>
            </main>
        </>
    );
}

Welcome.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
