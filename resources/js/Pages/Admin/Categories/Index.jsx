import { Link, useForm } from '@inertiajs/react'
import AppLayout from '@/layouts/AppLayout'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function Index({ categories }) {
    const { delete: destroy, processing } = useForm()

    const handleDelete = (id) => {
        if (!confirm('Voulez-vous vraiment supprimer cette catégorie ?')) {
            return
        }

        destroy(route('admin.categories.destroy', id))
    }

    return (
        <div className="p-6">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold">
                        Catégories
                    </h1>

                    <p className="text-muted-foreground">
                        Gérez les catégories de votre boutique.
                    </p>
                </div>

                <Button asChild className="w-full sm:w-auto">
                    <Link href={route('admin.categories.create')}>
                        Ajouter une catégorie
                    </Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Liste des catégories
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    {categories.data.length === 0 ? (
                        <div className="py-12 text-center text-muted-foreground">
                            Aucune catégorie trouvée.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Desktop Table */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-muted/50">
                                        <tr className="border-b text-left">
                                            <th className="p-3">Nom</th>
                                            <th className="p-3">Slug</th>
                                            <th className="p-3">Statut</th>
                                            <th className="p-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categories.data.map((category) => (
                                            <tr key={category.id} className="border-b hover:bg-muted/20 transition-colors">
                                                <td className="p-3 font-medium">{category.name}</td>
                                                <td className="p-3 text-muted-foreground">{category.slug}</td>
                                                <td className="p-3">
                                                    <Badge variant={category.is_active ? 'default' : 'secondary'}>
                                                        {category.is_active ? 'Active' : 'Inactive'}
                                                    </Badge>
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex gap-2">
                                                        <Button variant="outline" size="sm" asChild>
                                                            <Link href={route('admin.categories.edit', category.id)}>
                                                                Modifier
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            size="sm"
                                                            onClick={() => handleDelete(category.id)}
                                                            disabled={processing}
                                                        >
                                                            Supprimer
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="grid grid-cols-1 gap-4 md:hidden">
                                {categories.data.map((category) => (
                                    <Card key={category.id} className="p-4">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="space-y-1">
                                                <p className="font-bold text-lg">{category.name}</p>
                                                <p className="text-xs text-muted-foreground">{category.slug}</p>
                                            </div>
                                            <Badge variant={category.is_active ? 'default' : 'secondary'}>
                                                {category.is_active ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" asChild className="flex-1">
                                                <Link href={route('admin.categories.edit', category.id)}>
                                                    Modifier
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                className="flex-1"
                                                onClick={() => handleDelete(category.id)}
                                                disabled={processing}
                                            >
                                                Supprimer
                                            </Button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

Index.layout = (page) => (
    <AppLayout>
        {page}
    </AppLayout>
)
