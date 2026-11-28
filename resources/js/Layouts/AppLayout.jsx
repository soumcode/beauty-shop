import {
    BarChart3,
    Bell,
    CheckCircle,
    CreditCard,
    Heart,
    House,
    MapPin,
    PackageCheck,
    PackageSearch,
    Pencil,
    Plus,
    Receipt,
    Settings,
    Tags,
    Truck,
    UserRound,
    Users,
    Warehouse,
    LayoutDashboard,
    LogOut,
    Package,
    ShoppingBag,
    ShoppingCart,
    Tag,
    User,
} from 'lucide-react'

import {
    Link,
    router,
    usePage,
} from '@inertiajs/react'

import { useState } from 'react'

const pageContexts = {
    'Admin/Categories/Create': { label: 'Nouvelle catégorie', icon: Plus },
    'Admin/Categories/Edit': { label: 'Modifier la catégorie', icon: Pencil },
    'Admin/Categories/Index': { label: 'Catégories', icon: Tags },
    'Admin/Dashboard': { label: 'Dashboard', icon: LayoutDashboard },
    'Admin/DeliveryZones/Index': { label: 'Tarifs de livraison', icon: MapPin },
    'Admin/Drivers/Create': { label: 'Nouveau livreur', icon: Plus },
    'Admin/Drivers/Edit': { label: 'Modifier le livreur', icon: Pencil },
    'Admin/Drivers/Index': { label: 'Livreurs', icon: Users },
    'Admin/Orders/Index': { label: 'Commandes', icon: Receipt },
    'Admin/Orders/Show': { label: 'Détail de la commande', icon: PackageCheck },
    'Admin/Products/Create': { label: 'Nouveau produit', icon: Plus },
    'Admin/Products/Edit': { label: 'Modifier le produit', icon: Pencil },
    'Admin/Products/Index': { label: 'Produits', icon: ShoppingBag },
    'Admin/Promotions/Create': { label: 'Nouvelle promotion', icon: Plus },
    'Admin/Promotions/Edit': { label: 'Modifier la promotion', icon: Pencil },
    'Admin/Promotions/Index': { label: 'Promotions', icon: Tags },
    'Admin/Stock/Index': { label: 'Gestion du stock', icon: Warehouse },
    Cart: { label: 'Mon panier', icon: ShoppingCart },
    Checkout: { label: 'Paiement', icon: CreditCard },
    'Client/Addresses/Create': { label: 'Nouvelle adresse', icon: Plus },
    'Client/Addresses/Edit': { label: 'Modifier une adresse', icon: Pencil },
    'Client/Addresses/Index': { label: 'Mes adresses', icon: MapPin },
    'Client/Dashboard': { label: 'Mon dashboard', icon: LayoutDashboard },
    'Client/Favorites/Index': { label: 'Mes favoris', icon: Heart },
    'Client/Notifications/Index': { label: 'Mes notifications', icon: Bell },
    'Client/Orders/Index': { label: 'Mes commandes', icon: Package },
    'Client/Orders/Show': { label: 'Détail de la commande', icon: PackageCheck },
    'Client/Profile': { label: 'Mon profil', icon: UserRound },
    'Livreur/Dashboard': { label: 'Dashboard livreur', icon: LayoutDashboard },
    'Livreur/Deliveries/Index': { label: 'Mes livraisons', icon: Truck },
    'Livreur/Deliveries/Show': { label: 'Détail de la livraison', icon: Truck },
    'Orders/Confirmation': { label: 'Confirmation de commande', icon: CheckCircle },
    'Profile/Edit': { label: 'Mon profil', icon: Settings },
    'Products/Index': { label: 'Catalogue produits', icon: PackageSearch },
    'Products/Show': { label: 'Détail du produit', icon: ShoppingBag },
}

export default function AppLayout({ children }) {
    const page = usePage()
    const auth = page.props.auth
    const component = page.component

    const user = auth?.user
    const pageContext = pageContexts[component] ?? {
        label: 'Ma Boutique',
        icon: House,
    }
    const PageIcon = pageContext.icon

    const unreadNotificationsCount =
        auth?.unreadNotificationsCount ?? 0

    const [
        mobileMenuOpen,
        setMobileMenuOpen,
    ] = useState(false)

    const clientNavigation = [
        {
            label: 'Mon dashboard',
            href: route('dashboard'),
            icon: LayoutDashboard,
        },
        {
            label: 'Produits',
            href: route('products.index'),
            icon: ShoppingBag,
        },
        {
            label: 'Mes commandes',
            href: route('client.orders.index'),
            icon: Package,
        },
        {
            label: 'Mes notifications',
            href: route(
                'client.notifications.index'
            ),
            icon: Bell,
            badge: unreadNotificationsCount,
        },
        {
            label: 'Mes favoris',
            href: route(
                'client.favorites.index'
            ),
            icon: Heart,
        },
        {
            label: 'Mon panier',
            href: route('cart.index'),
            icon: ShoppingCart,
        },
        {
            label: 'Mes adresses',
            href: route(
                'client.addresses.index'
            ),
            icon: MapPin,
        },
        {
            label: 'Mon profil',
            href: route('profile.edit'),
            icon: User,
        },
    ]

    const adminNavigation = [
        {
            label: 'Dashboard',
            href: route('admin.dashboard'),
            icon: LayoutDashboard,
        },
        {
            label: 'Produits',
            href: route(
                'admin.products.index'
            ),
            icon: ShoppingBag,
        },
        {
            label: 'Stock',
            href: route(
                'admin.stock.index'
            ),
            icon: Package,
        },
        {
            label: 'Catégories',
            href: route(
                'admin.categories.index'
            ),
            icon: BarChart3,
        },
        {
            label: 'Tarifs de livraison',
            href: route('admin.delivery-zones.index'),
            icon: MapPin,
        },
        {
            label: 'Commandes',
            href: route(
                'admin.orders.index'
            ),
            icon: Package,
        },
        {
            label: 'Livreurs',
            href: route('admin.drivers.index'),
            icon: Users,
        },
        {
            label: 'Promotions',
            href: route(
                'admin.promotions.index'
            ),
            icon: Tag,
        },
    ]

    const livreurNavigation = [
        {
            label: 'Dashboard',
            href: route('livreur.dashboard'),
            icon: LayoutDashboard,
        },
        {
            label: 'Mes livraisons',
            href: route(
                'livreur.deliveries.index'
            ),
            icon: Package,
        },
    ]

    const navigation =
        user?.role === 'admin'
            ? adminNavigation
            : user?.role === 'livreur'
                ? livreurNavigation
                : clientNavigation

    const handleLogout = () => {
        router.post(
            route('logout')
        )
    }

    const isActive = (href) => {
        return window.location.href === href
    }

    return (
        <div className="min-h-screen bg-muted/30">

            {/* Menu mobile */}

            <div className="border-b bg-background md:hidden">

                <div className="flex items-center justify-between px-4 py-4">

                    <Link
                        href={route(
                            'products.index'
                        )}
                        className="flex items-center gap-2 text-xl font-bold"
                    >
                        <PageIcon className="h-5 w-5 text-primary" aria-hidden="true" />
                        Ma Boutique
                    </Link>

                    <button
                        type="button"
                        onClick={() =>
                            setMobileMenuOpen(
                                !mobileMenuOpen
                            )
                        }
                        className="rounded-md border px-3 py-2"
                    >
                        Menu
                    </button>

                </div>

                {mobileMenuOpen && (
                    <div className="border-t px-4 py-4">

                        <nav className="space-y-2">

                            {navigation.map(
                                (item) => {
                                    const Icon =
                                        item.icon

                                    return (
                                        <Link
                                            key={
                                                item.label
                                            }
                                            href={
                                                item.href
                                            }
                                            onClick={() =>
                                                setMobileMenuOpen(
                                                    false
                                                )
                                            }
                                            className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-muted"
                                        >
                                            <div className="flex items-center gap-3">

                                                <Icon className="h-5 w-5" />

                                                <span>
                                                    {
                                                        item.label
                                                    }
                                                </span>

                                            </div>

                                            {item.badge > 0 && (
                                                <span className="flex min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 py-0.5 text-xs font-semibold text-destructive-foreground">
                                                    {item.badge > 99
                                                        ? '99+'
                                                        : item.badge}
                                                </span>
                                            )}

                                        </Link>
                                    )
                                }
                            )}

                            <button
                                type="button"
                                onClick={
                                    handleLogout
                                }
                                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-destructive hover:bg-muted"
                            >
                                <LogOut className="h-5 w-5" />

                                <span>
                                    Déconnexion
                                </span>
                            </button>

                        </nav>

                    </div>
                )}

            </div>

            <div className="flex min-h-screen">

                {/* Sidebar desktop */}

                <aside className="hidden w-64 border-r bg-background md:block">

                    <div className="flex h-full flex-col">

                        {/* Logo */}

                        <div className="border-b px-6 py-6">

                            <Link
                                href={route(
                                    'products.index'
                                )}
                                className="text-xl font-bold"
                            >
                                Ma Boutique
                            </Link>

                        </div>

                        {/* Utilisateur */}

                        <div className="border-b px-6 py-4">

                            <p className="font-semibold">
                                {user?.name}
                            </p>

                            <p className="text-sm capitalize text-muted-foreground">
                                {user?.role}
                            </p>

                        </div>

                        {/* Navigation */}

                        <nav className="flex-1 space-y-1 p-4">

                            {navigation.map(
                                (item) => {
                                    const Icon =
                                        item.icon

                                    const active =
                                        isActive(
                                            item.href
                                        )

                                    return (
                                        <Link
                                            key={
                                                item.label
                                            }
                                            href={
                                                item.href
                                            }
                                            className={`flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition ${
                                                active
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'hover:bg-muted'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">

                                                <Icon className="h-5 w-5" />

                                                <span>
                                                    {
                                                        item.label
                                                    }
                                                </span>

                                            </div>

                                            {item.badge > 0 && (
                                                <span
                                                    className={`flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold ${
                                                        active
                                                            ? 'bg-primary-foreground text-primary'
                                                            : 'bg-destructive text-destructive-foreground'
                                                    }`}
                                                >
                                                    {item.badge > 99
                                                        ? '99+'
                                                        : item.badge}
                                                </span>
                                            )}

                                        </Link>
                                    )
                                }
                            )}

                        </nav>

                        {/* Déconnexion */}

                        <div className="border-t p-4">

                            <button
                                type="button"
                                onClick={
                                    handleLogout
                                }
                                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-destructive hover:bg-muted"
                            >
                                <LogOut className="h-5 w-5" />

                                <span>
                                    Déconnexion
                                </span>
                            </button>

                        </div>

                    </div>

                </aside>

                {/* Contenu principal */}

                <main className="flex-1">

                    {/* Header desktop */}

                    <header className="hidden border-b bg-background px-6 py-4 md:block">

                        <div className="flex items-center justify-between">

                            <div>

                                <h1 className="flex items-center gap-2 text-lg font-semibold">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <PageIcon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    {pageContext.label}
                                </h1>

                                <p className="text-sm text-muted-foreground">
                                    Bienvenue,{' '}
                                    {user?.name}
                                </p>

                            </div>

                        </div>

                    </header>

                    {/* Page */}

                    <div>
                        {children}
                    </div>

                </main>

            </div>

        </div>
    )
}
