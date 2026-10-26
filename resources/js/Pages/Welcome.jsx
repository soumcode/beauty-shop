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
    const categories = [
        { title: 'Soins du visage', description: 'Hydratation, éclat et routine premium', accent: 'bg-amber-50 text-amber-900' },
        { title: 'Beauté corporelle', description: 'Peaux souples, éclat instantané et confort', accent: 'bg-rose-50 text-rose-900' },
        { title: 'Parfums & luxe', description: 'Fragrances sensuelles et signatures raffinées', accent: 'bg-stone-100 text-stone-800' },
    ]

    const featuredProducts = [
        { name: 'Huile de Rose Gold', price: '12 500 FCFA', tag: 'Best seller' },
        { name: 'Serum Éclat Lumière', price: '15 000 FCFA', tag: 'Nouveau' },
        { name: 'Crème de Nuit Velvet', price: '18 500 FCFA', tag: 'Premium' },
    ]

    const promises = [
        { icon: Crown, title: 'Produits sélectionnés', text: 'Des marques reconnues pour leur efficacité, leur qualité et leur luxe discret.' },
        { icon: Heart, title: 'Bien-être beauté', text: 'Une routine pensée pour chaque type de peau, chaque besoin et chaque moment.' },
        { icon: ShoppingBag, title: 'Livraison rapide', text: 'Commande simple, suivi fluide et livraison rapide partout à Abidjan.' },
    ]

    const testimonials = [
        { quote: 'Le packaging est magnifique, la qualité est au rendez-vous et la livraison a été ultra rapide.', author: 'Aïcha B.' },
        { quote: 'J’ai enfin trouvé une boutique qui allie luxe, efficacité et simplicité sur mobile.', author: 'Marie K.' },
        { quote: 'Les routines proposées sont parfaites pour mon type de peau. Je recommande sans hésiter.', author: 'Nadia D.' },
    ]

    return (
        <>
            <Head
                title="Beauty Shop - Éclat & Luxe | Cosmétiques Premium à Abidjan"
                meta={{
                    description: 'Découvrez Beauty Shop, l’excellence du soin et de la beauté à Abidjan. Produits premium, livraison rapide et routine beauté inspirée du luxe.',
                    keywords: 'beauté, cosmétiques, luxe, Abidjan, soins visage, produits premium, boutique beauté Côte d’Ivoire',
                }}
            />
            <main className="relative min-h-screen bg-transparent text-foreground selection:bg-primary selection:text-primary-foreground">
                <section className="relative overflow-hidden px-4 pb-8 pt-8 sm:px-6 lg:px-8">
                    <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(201,160,96,0.2),_transparent_55%)]" />
                    <div className="relative mx-auto max-w-7xl">
                        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                            <div className="space-y-6 pt-8 text-center lg:text-left">
                                <Badge variant="outline" className="inline-flex items-center gap-2 border-primary/30 bg-primary/5 px-4 py-1 text-sm text-primary">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    L’excellence du soin et de la beauté
                                </Badge>

                                <h1 className="font-heading text-4xl leading-tight tracking-tight text-[#2d1b12] sm:text-5xl lg:text-7xl">
                                    Révélez votre <span className="text-primary">Éclat naturel</span>
                                </h1>

                                <p className="mx-auto max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0">
                                    Une expérience beauté premium pensée pour votre routine, votre style et votre peau.
                                    Produits raffinés, livraison rapide et soins de luxe à Abidjan.
                                </p>

                                <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
                                    <Button asChild size="lg" className="h-12 px-6 text-base font-semibold shadow-lg shadow-primary/20 sm:h-14 sm:px-8 sm:text-lg">
                                        <Link href={route('products.index')}>
                                            Découvrir la collection
                                            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" size="lg" className="h-12 px-6 text-base font-semibold sm:h-14 sm:px-8 sm:text-lg">
                                        <Link href={route('products.index', { sort: 'top-rated' })}>
                                            Les incontournables
                                        </Link>
                                    </Button>
                                </div>

                                <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm text-muted-foreground lg:justify-start">
                                    <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-current text-primary" /> 4.9/5 clients</span>
                                    <span className="flex items-center gap-2"><Heart className="h-4 w-4 text-primary" /> 10k+ clientes satisfaites</span>
                                    <span className="flex items-center gap-2"><ShoppingBag className="h-4 w-4 text-primary" /> Livraison Abidjan</span>
                                </div>
                            </div>

                            <div className="relative mx-auto w-full max-w-md">
                                <div className="rounded-[2rem] border border-primary/10 bg-white/80 p-4 shadow-[0_30px_80px_rgba(77,53,22,0.12)] backdrop-blur">
                                    <div className="rounded-[1.5rem] bg-[linear-gradient(135deg,_rgba(206,170,104,0.15),_rgba(255,255,255,0.7))] p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Collection</p>
                                                <h2 className="mt-2 font-heading text-3xl text-[#2d1b12]">Luxe dur.</h2>
                                            </div>
                                            <img src="/images/luxury-beautyshop-gold-emblem.png" alt="Logo Beauty Shop" className="h-14 w-14 rounded-full border border-primary/20 bg-white/90 object-cover" />
                                        </div>

                                        <div className="mt-6 rounded-[1.5rem] bg-white p-3 shadow-sm">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Sérum éclat</p>
                                                    <p className="mt-1 text-lg font-bold text-[#2d1b12]">Lumière Gold</p>
                                                </div>
                                                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">Premium</span>
                                            </div>
                                            <div className="mt-4 h-48 rounded-[1.25rem] bg-[radial-gradient(circle_at_top,_rgba(199,157,73,0.35),_rgba(255,255,255,0.75)_65%)]" />
                                            <div className="mt-4 flex items-center justify-between">
                                                <p className="text-2xl font-bold text-[#2d1b12]">15 000 FCFA</p>
                                                <Button asChild size="sm" className="h-10 px-4">
                                                    <Link href={route('products.index')}>Voir</Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 text-center">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Catégories</p>
                            <h2 className="mt-3 font-heading text-3xl text-[#2d1b12] sm:text-4xl">Une routine pensée pour chaque besoin</h2>
                        </div>

                        <div className="grid gap-5 md:grid-cols-3">
                            {categories.map((category) => (
                                <article key={category.title} className="rounded-[1.5rem] border border-primary/10 bg-white/80 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${category.accent}`}>
                                        Signature
                                    </div>
                                    <h3 className="mt-4 text-2xl font-heading text-[#2d1b12]">{category.title}</h3>
                                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{category.description}</p>
                                    <Link href={route('products.index')} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                                        Explorer <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-[#f8f4ee] px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center lg:flex-row lg:text-left">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Sélection</p>
                                <h2 className="mt-3 font-heading text-3xl text-[#2d1b12] sm:text-4xl">Nos produits vedettes</h2>
                            </div>
                            <Link href={route('products.index')} className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                                Voir tous les produits <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {featuredProducts.map((product) => (
                                <article key={product.name} className="overflow-hidden rounded-[1.6rem] border border-primary/10 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <div className="h-52 bg-[linear-gradient(135deg,_rgba(227,200,141,0.22),_rgba(255,255,255,0.8))] p-4">
                                        <div className="flex h-full items-end justify-between rounded-[1.2rem] border border-white/60 bg-white/40 p-4">
                                            <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-primary">{product.tag}</span>
                                            <Heart className="h-5 w-5 text-primary" />
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-xl font-bold text-[#2d1b12]">{product.name}</h3>
                                        <p className="mt-2 text-sm text-muted-foreground">Formule luxueuse à base d’ingrédients sensés et actifs ciblés.</p>
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className="text-xl font-bold text-[#2d1b12]">{product.price}</span>
                                            <Button asChild variant="outline" className="h-10 px-4">
                                                <Link href={route('products.index')}>Ajouter</Link>
                                            </Button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 text-center">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Pourquoi nous</p>
                            <h2 className="mt-3 font-heading text-3xl text-[#2d1b12] sm:text-4xl">Une expérience beauté premium, pensée pour vous</h2>
                        </div>

                        <div className="grid gap-5 md:grid-cols-3">
                            {promises.map((item) => {
                                const Icon = item.icon
                                return (
                                    <article key={item.title} className="rounded-[1.5rem] border border-primary/10 bg-white p-6 shadow-sm">
                                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <h3 className="mt-5 text-xl font-bold text-[#2d1b12]">{item.title}</h3>
                                        <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
                                    </article>
                                )
                            })}
                        </div>
                    </div>
                </section>

                <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="text-center">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Avis clients</p>
                            <h2 className="mt-3 font-heading text-3xl text-[#2d1b12] sm:text-4xl">Ils ont adopté le luxe Beauty Shop</h2>
                        </div>

                        <div className="mt-8 grid gap-5 md:grid-cols-3">
                            {testimonials.map((testimonial) => (
                                <article key={testimonial.author} className="rounded-[1.5rem] border border-primary/10 bg-[#fffaf3] p-6 shadow-sm">
                                    <div className="flex gap-1 text-primary">
                                        {[...Array(5)].map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}
                                    </div>
                                    <p className="mt-4 text-base leading-7 text-[#2d1b12]">“{testimonial.quote}”</p>
                                    <p className="mt-5 text-sm font-semibold text-muted-foreground">{testimonial.author}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="px-4 pb-18 pt-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl rounded-[2rem] bg-[linear-gradient(135deg,_rgba(191,146,73,1),_rgba(131,92,38,1))] p-8 text-center text-white shadow-[0_25px_70px_rgba(88,63,27,0.25)] sm:p-12">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Beauty Shop</p>
                        <h2 className="mt-4 font-heading text-3xl sm:text-5xl">Votre ritual beauté commence ici</h2>
                        <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
                            Offrez à votre routine l’éclat du luxe avec des soins haut de gamme, simples à commander et rapides à recevoir.
                        </p>
                        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button asChild size="lg" variant="secondary" className="h-12 px-7 text-base font-semibold text-[#2d1b12] sm:h-14 sm:px-8">
                                <Link href={route('products.index')}>Commander maintenant</Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="h-12 border-white/60 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/10 sm:h-14 sm:px-8">
                                <Link href={route('products.index', { sort: 'top-rated' })}>Découvrir les favoris</Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <footer className="border-t border-primary/10 bg-white/80 px-4 py-12 sm:px-6 lg:px-8">
                    <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
                        <div>
                            <div className="flex items-center gap-3">
                                <img src="/images/luxury-beautyshop-gold-emblem.png" alt="Beauty Shop" className="h-10 w-10 rounded-full border border-primary/20 object-cover" />
                                <span className="font-heading text-2xl text-[#2d1b12]">Beauty Shop</span>
                            </div>
                            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                                Boutique beauté premium à Abidjan, pensée pour une beauté naturelle, éclatante et luxueuse.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#2d1b12]">Navigation</h3>
                            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                                <li><Link href={route('home')}>Accueil</Link></li>
                                <li><Link href={route('products.index')}>Produits</Link></li>
                                <li><Link href={route('login')}>Connexion</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#2d1b12]">Contact</h3>
                            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                                <li>Abidjan, Côte d’Ivoire</li>
                                <li>support@beautyshop.ci</li>
                                <li>Livraison express 24/48h</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mx-auto mt-8 max-w-7xl border-t border-primary/10 pt-6 text-center text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Beauty Shop — L’éclat du luxe à portée de main.
                    </div>
                </footer>
            </main>
        </>
    )
}

Welcome.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
