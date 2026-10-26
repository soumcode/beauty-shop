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

export default function Welcome({ categories = [], featuredProducts = [], reviews = [], averageRating = 0, reviewCount = 0 }) {
    const promises = [
        { icon: Crown, title: 'Sélection beauté', text: 'Des produits choisis pour accompagner vos routines et révéler votre éclat.' },
        { icon: Heart, title: 'Votre bien-être', text: 'Une expérience pensée pour prendre soin de vous, simplement.' },
        { icon: ShoppingBag, title: 'Livraison à Abidjan', text: 'Commandez en ligne et faites-vous livrer dans la région d’Abidjan.' },
    ]

    return (
        <>
            <Head
                title="Beauté, soin et élégance à Abidjan"
                meta={{
                    description: 'Découvrez une sélection de soins et produits beauté chez Beauty Shop à Abidjan. Parcourez le catalogue et commandez en ligne.',
                    keywords: 'beauté, cosmétiques, luxe, Abidjan, soins visage, produits premium, boutique beauté Côte d’Ivoire',
                    'og:type': 'website',
                    'og:site_name': 'Beauty Shop',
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
                                    Beauté, soin et élégance
                                </Badge>

                                <h1 className="font-heading text-4xl leading-tight tracking-tight text-[#2d1b12] sm:text-5xl lg:text-7xl">
                                    Révélez votre <span className="text-primary">Éclat naturel</span>
                                </h1>

                                <p className="mx-auto max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0">
                                    Découvrez une sélection de soins et de produits beauté, avec une expérience de commande simple et une livraison disponible à Abidjan.
                                </p>

                                <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
                                    <Button asChild size="lg" className="h-12 px-6 text-base font-semibold shadow-lg shadow-primary/20 sm:h-14 sm:px-8 sm:text-lg">
                                        <Link href={route('products.index')}>
                                            Découvrir la collection
                                            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" size="lg" className="h-12 px-6 text-base font-semibold sm:h-14 sm:px-8 sm:text-lg">
                                        <Link href={route('products.index', { sort: 'top_rated' })}>
                                            Les incontournables
                                        </Link>
                                    </Button>
                                </div>

                                <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm text-muted-foreground lg:justify-start">
                                    {reviewCount > 0 && (
                                        <span className="flex items-center gap-2">
                                            <Star className="h-4 w-4 fill-current text-primary" />
                                            {averageRating}/5 ({reviewCount} avis)
                                        </span>
                                    )}
                                    <span className="flex items-center gap-2"><ShoppingBag className="h-4 w-4 text-primary" /> Livraison à Abidjan</span>
                                </div>
                            </div>

                            <div className="relative mx-auto w-full max-w-md">
                                <div className="rounded-[2rem] border border-primary/10 bg-white/80 p-4 shadow-[0_30px_80px_rgba(77,53,22,0.12)] backdrop-blur">
                                    <div className="rounded-[1.5rem] bg-[linear-gradient(135deg,_rgba(206,170,104,0.15),_rgba(255,255,255,0.7))] p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">À découvrir</p>
                                                <h2 className="mt-2 font-heading text-3xl text-[#2d1b12]">Collection beauté</h2>
                                            </div>
                                            <img src="/images/luxury-beautyshop-gold-emblem.webp" alt="Logo Beauty Shop" width="512" height="512" className="h-14 w-14 rounded-full border border-primary/20 bg-white/90 object-cover" />
                                        </div>

                                        <div className="mt-6 rounded-[1.5rem] bg-white p-3 shadow-sm">
                                            {featuredProducts[0] ? (
                                                <>
                                                    <Link
                                                        href={route('products.show', featuredProducts[0].slug)}
                                                        className="block"
                                                    >
                                                        {featuredProducts[0].image ? (
                                                            <img
                                                                src={`/storage/${featuredProducts[0].image}`}
                                                                alt={featuredProducts[0].name}
                                                                width="600"
                                                                height="600"
                                                                fetchPriority="high"
                                                                className="mt-4 h-48 w-full rounded-[1.25rem] object-cover"
                                                            />
                                                        ) : (
                                                            <div className="mt-4 flex h-48 items-center justify-center rounded-[1.25rem] bg-[radial-gradient(circle_at_top,_rgba(199,157,73,0.35),_rgba(255,255,255,0.75)_65%)]">
                                                                <Sparkles className="h-10 w-10 text-primary" aria-hidden="true" />
                                                            </div>
                                                        )}
                                                        <p className="mt-4 text-lg font-bold text-[#2d1b12]">
                                                            {featuredProducts[0].name}
                                                        </p>
                                                    </Link>
                                                    <div className="mt-4 flex items-center justify-between gap-3">
                                                        <p className="text-xl font-bold text-[#2d1b12]">
                                                            {Number(featuredProducts[0].price).toLocaleString('fr-FR')} FCFA
                                                        </p>
                                                        <Button asChild size="sm" className="h-10 px-4">
                                                            <Link href={route('products.show', featuredProducts[0].slug)}>Voir</Link>
                                                        </Button>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="mt-4 flex h-64 flex-col items-center justify-center rounded-[1.25rem] bg-[radial-gradient(circle_at_top,_rgba(199,157,73,0.25),_rgba(255,255,255,0.75)_65%)] text-center">
                                                    <Sparkles className="h-10 w-10 text-primary" aria-hidden="true" />
                                                    <p className="mt-3 font-medium text-[#2d1b12]">Notre collection arrive bientôt</p>
                                                </div>
                                            )}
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

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {categories.map((category) => (
                                <article key={category.id} className="rounded-[1.5rem] border border-primary/10 bg-white/80 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6">
                                    <div className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                        Collection
                                    </div>
                                    <h3 className="mt-4 text-xl font-heading text-[#2d1b12] sm:text-2xl">{category.name}</h3>
                                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{category.description || 'Découvrez notre sélection beauté pour cette catégorie.'}</p>
                                    <Link href={route('products.index', { category: category.id })} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">
                                        Explorer <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </article>
                            ))}
                            {categories.length === 0 && (
                                <p className="text-center text-muted-foreground sm:col-span-2 lg:col-span-3">Les catégories seront bientôt disponibles.</p>
                            )}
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

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredProducts.map((product) => (
                                <article key={product.id} className="overflow-hidden rounded-[1.6rem] border border-primary/10 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
                                    <Link href={route('products.show', product.slug)} className="block overflow-hidden">
                                        {product.image ? (
                                            <img src={`/storage/${product.image}`} alt={product.name} width="600" height="600" loading="lazy" decoding="async" className="h-52 w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
                                        ) : (
                                            <div className="flex h-52 items-center justify-center bg-[linear-gradient(135deg,_rgba(227,200,141,0.22),_rgba(255,255,255,0.8))]">
                                                <Sparkles className="h-10 w-10 text-primary" aria-hidden="true" />
                                            </div>
                                        )}
                                    </Link>
                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-[#2d1b12] sm:text-xl">{product.name}</h3>
                                        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-muted-foreground">{product.description || 'Découvrez ce produit de notre sélection beauté.'}</p>
                                        <div className="mt-4 flex items-center justify-between gap-3">
                                            <span className="text-lg font-bold text-[#2d1b12] sm:text-xl">{Number(product.price).toLocaleString('fr-FR')} FCFA</span>
                                            <Button asChild variant="outline" className="h-10 px-4">
                                                <Link href={route('products.show', product.slug)}>Découvrir</Link>
                                            </Button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                            {featuredProducts.length === 0 && (
                                <p className="text-center text-muted-foreground sm:col-span-2 lg:col-span-3">Aucun produit n’est disponible pour le moment.</p>
                            )}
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

                {reviews.length > 0 && (
                <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="text-center">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Avis clients</p>
                            <h2 className="mt-3 font-heading text-3xl text-[#2d1b12] sm:text-4xl">Les avis de nos clients</h2>
                        </div>

                        <div className="mt-8 grid gap-5 md:grid-cols-3">
                            {reviews.map((review) => (
                                <article key={review.id} className="rounded-[1.5rem] border border-primary/10 bg-[#fffaf3] p-6 shadow-sm">
                                    <div className="flex gap-1 text-primary">
                                        {[...Array(5)].map((_, index) => <Star key={index} className={`h-4 w-4 ${index < review.rating ? 'fill-current' : 'text-primary/30'}`} />)}
                                    </div>
                                    <p className="mt-4 text-base leading-7 text-[#2d1b12]">“{review.comment}”</p>
                                    <p className="mt-5 text-sm font-semibold text-muted-foreground">{review.user?.name || 'Client Beauty Shop'} — {review.product?.name}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
                )}

                <section className="px-4 pb-18 pt-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-5xl rounded-[2rem] bg-[linear-gradient(135deg,_rgba(191,146,73,1),_rgba(131,92,38,1))] p-8 text-center text-white shadow-[0_25px_70px_rgba(88,63,27,0.25)] sm:p-12">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Beauty Shop</p>
                        <h2 className="mt-4 font-heading text-3xl sm:text-5xl">Votre rituel beauté commence ici</h2>
                        <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
                            Parcourez la collection et trouvez les essentiels qui accompagneront votre routine.
                        </p>
                        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button asChild size="lg" variant="secondary" className="h-12 px-7 text-base font-semibold text-[#2d1b12] sm:h-14 sm:px-8">
                                <Link href={route('products.index')}>Commander maintenant</Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="h-12 border-white/60 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/10 sm:h-14 sm:px-8">
                                <Link href={route('products.index')}>Voir toute la collection</Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <footer className="border-t border-primary/10 bg-white/80 px-4 py-12 sm:px-6 lg:px-8">
                    <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
                        <div>
                            <div className="flex items-center gap-3">
                                <img src="/images/luxury-beautyshop-gold-emblem.webp" alt="Beauty Shop" width="512" height="512" className="h-10 w-10 rounded-full border border-primary/20 object-cover" />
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
                                <li><Link href={route('contact')}>Contact</Link></li>
                                <li><Link href={route('login')}>Connexion</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-[#2d1b12]">Contact</h3>
                            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                                <li>Abidjan, Côte d’Ivoire</li>
                                <li>Livraison disponible à Abidjan</li>
                                <li><Link href={route('contact')}>Nous contacter</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="mx-auto mt-8 max-w-7xl border-t border-primary/10 pt-6 text-center text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Beauty Shop — L’éclat au quotidien.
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
