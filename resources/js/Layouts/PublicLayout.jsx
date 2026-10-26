import { Link, router, usePage } from '@inertiajs/react'
import {
    LogOut,
    Home,
    LogIn,
    Menu,
    Search,
    ShoppingBag,
    ShoppingCart,
    User,
    UserPlus,
    X,
} from 'lucide-react'
import { useState } from 'react'

import { useCart } from '@/contexts/CartContext'

export default function PublicLayout({ children }) {
    const { auth } = usePage().props

    const user = auth?.user

    const { getCartCount } = useCart()

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const cartCount = getCartCount()

    const logout = () => {
        router.post(route('logout'))
    }

    const getDashboardRoute = () => {
        if (!user) {
            return route('login')
        }

        if (user.role === 'admin') {
            return route('admin.dashboard')
        }

        if (user.role === 'livreur') {
            return route('livreur.dashboard')
        }

        return route('dashboard')
    }

    return (
        <div className="min-h-screen bg-background">
            <a
                href="#main-content"
                className="sr-only z-[60] rounded-md bg-background px-4 py-3 font-medium text-foreground shadow-lg focus:fixed focus:left-4 focus:top-4 focus:not-sr-only"
            >
                Aller au contenu principal
            </a>
            <header className="sticky top-0 z-50 border-b border-primary/10 bg-white/80 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    <Link
                        href={route('home')}
                        className="flex items-center gap-2 text-xl font-bold"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <img
                            src="/images/luxury-beautyshop-gold-emblem.webp"
                            alt="Emblème Beauty Shop"
                            width="512"
                            height="512"
                            className="h-9 w-9 rounded-full border border-primary/30 bg-white/60 object-cover shadow-sm"
                        />
                        <span className="font-heading tracking-wide text-[#2d1b12]">Beauty Shop</span>
                    </Link>

                    <nav aria-label="Navigation principale" className="hidden items-center gap-6 md:flex">
                        <Link
                            href={route('home')}
                            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
                        >
                            <Home className="h-4 w-4" aria-hidden="true" />
                            Accueil
                        </Link>

                        <Link
                            href={route('products.index')}
                            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
                        >
                            <Search className="h-4 w-4" aria-hidden="true" />
                            Produits
                        </Link>
                        <Link
                            href={route('contact')}
                            className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
                        >
                            Contact
                        </Link>
                    </nav>

                    <div className="hidden items-center gap-3 md:flex">
                        <Link
                            href={route('cart.index')}
                            className="relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-muted"
                        >
                            <ShoppingCart className="h-5 w-5" />
                            <span>Panier</span>
                            {cartCount > 0 && (
                                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-primary-foreground">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {!user ? (
                            <>
                                <Link
                                    href={route('login')}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-muted"
                                >
                                    <LogIn className="h-4 w-4" aria-hidden="true" />
                                    Connexion
                                </Link>

                                <Link
                                    href={route('register')}
                                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                                >
                                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                                    Inscription
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={getDashboardRoute()}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-muted"
                                >
                                    <User className="h-5 w-5" />
                                    <span>{user.name}</span>
                                </Link>

                                <button
                                    type="button"
                                    onClick={logout}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                                >
                                    <LogOut className="h-5 w-5" />
                                    <span>Déconnexion</span>
                                </button>
                            </>
                        )}
                    </div>

                    <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {mobileMenuOpen && (
                    <nav id="mobile-navigation" aria-label="Navigation mobile" className="border-t bg-background md:hidden">
                        <div className="space-y-1 px-4 py-4">
                            <Link
                                href={route('home')}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
                            >
                                <Home className="h-5 w-5" aria-hidden="true" />
                                Accueil
                            </Link>

                            <Link
                                href={route('products.index')}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
                            >
                                <Search className="h-5 w-5" aria-hidden="true" />
                                Produits
                            </Link>
                            <Link
                                href={route('contact')}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
                            >
                                Contact
                            </Link>

                            <Link
                                href={route('cart.index')}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
                            >
                                <span className="flex items-center gap-2">
                                    <ShoppingCart className="h-5 w-5" />
                                    Panier
                                </span>
                                {cartCount > 0 && (
                                    <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-2 text-xs text-primary-foreground">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>

                            {!user ? (
                                <>
                                    <Link
                                        href={route('login')}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
                                    >
                                        <LogIn className="h-5 w-5" aria-hidden="true" />
                                        Connexion
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
                                    >
                                        <UserPlus className="h-4 w-4" aria-hidden="true" />
                                        Inscription
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href={getDashboardRoute()}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
                                    >
                                        <User className="h-5 w-5" />
                                        Mon espace
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={logout}
                                        className="flex w-full items-center gap-2 rounded-lg px-4 py-3 text-left text-sm font-medium hover:bg-muted"
                                    >
                                        <LogOut className="h-5 w-5" />
                                        Déconnexion
                                    </button>
                                </>
                            )}
                        </div>
                    </nav>
                )}
            </header>
            <div id="main-content" tabIndex="-1" className="pb-20 outline-none md:pb-0">
                {children}
            </div>

            <nav aria-label="Navigation principale mobile" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-2 backdrop-blur md:hidden">
                <div className="mx-auto grid max-w-md grid-cols-4 gap-2">
                    <Link href={route('home')} className="flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                        <Home className="h-4 w-4" />
                        Accueil
                    </Link>
                    <Link href={route('products.index')} className="flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                        <Search className="h-4 w-4" />
                        Produits
                    </Link>
                    <Link href={route('cart.index')} className="relative flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                        <ShoppingCart className="h-4 w-4" />
                        Panier
                        {cartCount > 0 && (
                            <span className="absolute right-2 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-medium text-primary-foreground">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <Link href={user ? getDashboardRoute() : route('login')} className="flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                        <User className="h-4 w-4" />
                        {user ? 'Compte' : 'Login'}
                    </Link>
                </div>
            </nav>
            <footer className="border-t bg-muted/20 px-4 py-6 pb-24 md:pb-6">
                <nav aria-label="Informations légales" className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                    <Link href={route('contact')} className="min-h-11 inline-flex items-center hover:text-foreground">
                        Contact
                    </Link>
                    <Link href={route('legal.show', 'cgv')} className="min-h-11 inline-flex items-center hover:text-foreground">
                        CGV
                    </Link>
                    <Link href={route('legal.show', 'mentions-legales')} className="min-h-11 inline-flex items-center hover:text-foreground">
                        Mentions légales
                    </Link>
                    <Link href={route('legal.show', 'confidentialite')} className="min-h-11 inline-flex items-center hover:text-foreground">
                        Confidentialité
                    </Link>
                    <Link href={route('legal.show', 'livraison-retours')} className="min-h-11 inline-flex items-center hover:text-foreground">
                        Livraison et retours
                    </Link>
                </nav>
            </footer>
        </div>
    )
}
