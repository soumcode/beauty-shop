import { useState } from 'react'
import { useForm } from '@inertiajs/react'
import AppLayout from '@/layouts/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const emptyForm = (defaultDeliveryFee) => ({
    city: '',
    commune: '',
    delivery_fee: defaultDeliveryFee,
    is_active: true,
})

export default function Index({ zones, defaultDeliveryFee }) {
    const [editingZone, setEditingZone] = useState(null)
    const {
        data,
        setData,
        post,
        patch,
        delete: destroy,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm(emptyForm(defaultDeliveryFee))

    const resetForm = () => {
        setEditingZone(null)
        reset()
        clearErrors()
    }

    const submit = (event) => {
        event.preventDefault()
        const options = {
            preserveScroll: true,
            onSuccess: resetForm,
        }

        if (editingZone) {
            patch(route('admin.delivery-zones.update', editingZone), options)
            return
        }

        post(route('admin.delivery-zones.store'), options)
    }

    const editZone = (zone) => {
        clearErrors()
        setEditingZone(zone.id)
        setData({
            city: zone.city,
            commune: zone.commune,
            delivery_fee: zone.delivery_fee,
            is_active: zone.is_active,
        })
    }

    const deleteZone = (zone) => {
        if (!window.confirm(`Supprimer le tarif de ${zone.commune} (${zone.city}) ?`)) {
            return
        }

        destroy(route('admin.delivery-zones.destroy', zone.id), {
            preserveScroll: true,
            onSuccess: () => {
                if (editingZone === zone.id) {
                    resetForm()
                }
            },
        })
    }

    return (
        <div className="space-y-6 p-4 sm:p-6">
            <div>
                <h1 className="text-2xl font-bold">Tarifs de livraison</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Configurez le tarif par ville et commune. Les zones sans tarif dédié conservent le tarif standard de{' '}
                    {Number(defaultDeliveryFee).toLocaleString('fr-FR')} FCFA.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{editingZone ? 'Modifier un tarif' : 'Ajouter une zone'}</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="delivery-city">Ville</Label>
                            <Input
                                id="delivery-city"
                                value={data.city}
                                onChange={(event) => setData('city', event.target.value)}
                                maxLength={120}
                                required
                            />
                            {errors.city && <p className="text-sm text-destructive">{errors.city}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="delivery-commune">Commune</Label>
                            <Input
                                id="delivery-commune"
                                value={data.commune}
                                onChange={(event) => setData('commune', event.target.value)}
                                maxLength={120}
                                required
                            />
                            {errors.commune && <p className="text-sm text-destructive">{errors.commune}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="delivery-fee">Frais (FCFA)</Label>
                            <Input
                                id="delivery-fee"
                                type="number"
                                inputMode="numeric"
                                min="0"
                                max="1000000"
                                step="1"
                                value={data.delivery_fee}
                                onChange={(event) => setData('delivery_fee', event.target.value)}
                                required
                            />
                            {errors.delivery_fee && <p className="text-sm text-destructive">{errors.delivery_fee}</p>}
                        </div>

                        <div className="flex items-center gap-3 self-end pb-2">
                            <input
                                id="delivery-zone-active"
                                type="checkbox"
                                checked={Boolean(data.is_active)}
                                onChange={(event) => setData('is_active', event.target.checked)}
                                className="h-4 w-4 rounded border-input"
                            />
                            <Label htmlFor="delivery-zone-active">Zone active</Label>
                        </div>

                        <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row">
                            <Button type="submit" disabled={processing} className="min-h-11">
                                {processing
                                    ? 'Enregistrement...'
                                    : editingZone
                                        ? 'Enregistrer les modifications'
                                        : 'Ajouter le tarif'}
                            </Button>
                            {editingZone && (
                                <Button type="button" variant="outline" onClick={resetForm} className="min-h-11">
                                    Annuler
                                </Button>
                            )}
                        </div>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Zones configurées</CardTitle>
                </CardHeader>
                <CardContent>
                    {zones.length === 0 ? (
                        <p className="py-8 text-center text-muted-foreground">
                            Aucun tarif par zone. Le tarif standard reste appliqué.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {zones.map((zone) => (
                                <article
                                    key={zone.id}
                                    className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div>
                                        <p className="font-semibold">{zone.commune} — {zone.city}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {Number(zone.delivery_fee).toLocaleString('fr-FR')} FCFA · {zone.is_active ? 'Active' : 'Désactivée'}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => editZone(zone)}
                                            className="min-h-11 flex-1 sm:flex-none"
                                        >
                                            Modifier
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            onClick={() => deleteZone(zone)}
                                            disabled={processing}
                                            className="min-h-11 flex-1 sm:flex-none"
                                        >
                                            Supprimer
                                        </Button>
                                    </div>
                                </article>
                            ))}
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
