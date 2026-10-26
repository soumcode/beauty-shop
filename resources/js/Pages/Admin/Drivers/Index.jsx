import { Link } from '@inertiajs/react'
import AppLayout from '@/layouts/AppLayout'

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function Index({ drivers }) {
    return (
        <div className="min-h-screen bg-muted/30 p-6">

            <div className="mx-auto max-w-6xl">

                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold">
                            Livreurs
                        </h1>

                        <p className="mt-2 text-muted-foreground">
                            Gérez les livreurs de votre boutique.
                        </p>
                    </div>

                    <Button asChild className="w-full sm:w-auto">
                        <Link
                            href={route(
                                'admin.drivers.create'
                            )}
                        >
                            Ajouter un livreur
                        </Link>
                    </Button>

                </div>

                <Card>

                    <CardHeader>
                        <CardTitle>
                            Liste des livreurs
                        </CardTitle>
                    </CardHeader>

                    <CardContent>

                        {drivers.length === 0 ? (
                            <div className="py-12 text-center text-muted-foreground">
                                Aucun livreur enregistré.
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {/* Desktop Table */}
                                <div className="hidden md:block overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-muted/50">
                                            <tr className="border-b text-left">
                                                <th className="p-3">Nom</th>
                                                <th className="p-3">Email</th>
                                                <th className="p-3">Téléphone</th>
                                                <th className="p-3">Livraisons actives</th>
                                                <th className="p-3">État</th>
                                                <th className="p-3">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {drivers.map((driver) => (
                                                <tr key={driver.id} className="border-b hover:bg-muted/20 transition-colors">
                                                    <td className="p-3 font-medium">{driver.name}</td>
                                                    <td className="p-3">{driver.email}</td>
                                                    <td className="p-3">{driver.phone}</td>
                                                    <td className="p-3">{driver.active_deliveries_count}</td>
                                                    <td className="p-3">
                                                        {driver.active_deliveries_count > 0 ? (
                                                            <Badge>En livraison</Badge>
                                                        ) : (
                                                            <Badge variant="secondary">Disponible</Badge>
                                                        )}
                                                    </td>
                                                    <td className="p-3">
                                                        <Button variant="outline" size="sm" asChild>
                                                            <Link href={route('admin.drivers.edit', driver.id)}>
                                                                Modifier
                                                            </Link>
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile Cards */}
                                <div className="grid grid-cols-1 gap-4 md:hidden">
                                    {drivers.map((driver) => (
                                        <Card key={driver.id} className="p-4">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="space-y-1">
                                                    <p className="font-bold text-lg">{driver.name}</p>
                                                    <p className="text-sm text-muted-foreground">{driver.email}</p>
                                                </div>
                                                <Badge variant={driver.active_deliveries_count > 0 ? 'default' : 'secondary'}>
                                                    {driver.active_deliveries_count > 0 ? 'En livraison' : 'Disponible'}
                                                </Badge>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                                <div className="flex flex-col">
                                                    <span className="text-muted-foreground text-xs uppercase font-semibold">Téléphone</span>
                                                    <span className="font-medium">{driver.phone}</span>
                                                </div>
                                                <div className="flex flex-col text-right">
                                                    <span className="text-muted-foreground text-xs uppercase font-semibold">Livraisons</span>
                                                    <span className="font-medium">{driver.active_deliveries_count}</span>
                                                </div>
                                            </div>
                                            <Button variant="outline" asChild className="w-full">
                                                <Link href={route('admin.drivers.edit', driver.id)}>
                                                    Modifier le profil
                                                </Link>
                                            </Button>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}

                    </CardContent>

                </Card>

            </div>

        </div>
    )
}

Index.layout = (page) => (
    <AppLayout>
        {page}
    </AppLayout>
)
