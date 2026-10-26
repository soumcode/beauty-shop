import { Link, useForm } from '@inertiajs/react'
import { useEffect, useState } from 'react'
import AppLayout from '@/layouts/AppLayout'

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Edit({
    product,
    categories,
}) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        progress,
    } = useForm({
        _method: 'put',

        category_id: product.category_id,
        name: product.name,
        slug: product.slug,
        description:
            product.description ?? '',
        price: product.price,
        stock: product.stock,
        status: product.status,

        image: null,
        gallery_images: [],
        gallery_images_to_remove: [],
    })

    const [imagePreview, setImagePreview] =
        useState(
            product.image
                ? `/storage/${product.image}`
                : null
        )
    const [galleryPreviews, setGalleryPreviews] = useState([])

    
    useEffect(() => {
        if (!data.image) {
            return
        }

        const objectUrl = URL.createObjectURL(
            data.image
        )

        setImagePreview(objectUrl)

        return () => {
            URL.revokeObjectURL(objectUrl)
        }
    }, [data.image])

    useEffect(() => {
        const previews = data.gallery_images.map((image) => ({
            fileName: image.name,
            url: URL.createObjectURL(image),
        }))

        setGalleryPreviews(previews)

        return () => {
            previews.forEach(({ url }) => URL.revokeObjectURL(url))
        }
    }, [data.gallery_images])

    const submit = (e) => {
        e.preventDefault()

        post(
            route(
                'admin.products.update',
                product.id
            ),
            {
                forceFormData: true,
            }
        )
    }

    return (
        <div className="p-6">

            {}
            <div className="mb-6">

                <Button
                    variant="outline"
                    asChild
                >
                    <Link
                        href={route(
                            'admin.products.index'
                        )}
                    >
                        Retour
                    </Link>
                </Button>

            </div>

            {}
            <Card className="mx-auto max-w-2xl">

                <CardHeader>

                    <CardTitle>
                        Modifier le produit
                    </CardTitle>

                </CardHeader>

                <CardContent>

                    <form
                        onSubmit={submit}
                        className="space-y-6"
                    >

                        {}
                        <div className="space-y-2">

                            <Label htmlFor="category_id">
                                Catégorie
                            </Label>

                            <select
                                id="category_id"
                                value={
                                    data.category_id
                                }
                                onChange={(e) =>
                                    setData(
                                        'category_id',
                                        e.target.value
                                    )
                                }
                                className="w-full rounded-md border px-3 py-2"
                            >

                                {categories.map(
                                    (category) => (
                                        <option
                                            key={
                                                category.id
                                            }
                                            value={
                                                category.id
                                            }
                                        >
                                            {
                                                category.name
                                            }
                                        </option>
                                    )
                                )}

                            </select>

                            {errors.category_id && (
                                <p className="text-sm text-red-500">
                                    {
                                        errors.category_id
                                    }
                                </p>
                            )}

                        </div>

                        {}
                        <div className="space-y-2">

                            <Label htmlFor="name">
                                Nom
                            </Label>

                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) =>
                                    setData(
                                        'name',
                                        e.target.value
                                    )
                                }
                            />

                            {errors.name && (
                                <p className="text-sm text-red-500">
                                    {errors.name}
                                </p>
                            )}

                        </div>

                        {}
                        <div className="space-y-2">

                            <Label htmlFor="slug">
                                Slug
                            </Label>

                            <Input
                                id="slug"
                                value={data.slug}
                                onChange={(e) =>
                                    setData(
                                        'slug',
                                        e.target.value
                                    )
                                }
                            />

                            {errors.slug && (
                                <p className="text-sm text-red-500">
                                    {errors.slug}
                                </p>
                            )}

                        </div>

                        {}
                        <div className="space-y-2">

                            <Label htmlFor="description">
                                Description
                            </Label>

                            <textarea
                                id="description"
                                value={
                                    data.description
                                }
                                onChange={(e) =>
                                    setData(
                                        'description',
                                        e.target.value
                                    )
                                }
                                className="min-h-32 w-full rounded-md border px-3 py-2"
                            />

                            {errors.description && (
                                <p className="text-sm text-red-500">
                                    {
                                        errors.description
                                    }
                                </p>
                            )}

                        </div>

                        {}
                        <div className="grid gap-6 sm:grid-cols-2">

                            {}
                            <div className="space-y-2">

                                <Label htmlFor="price">
                                    Prix
                                </Label>

                                <Input
                                    id="price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.price}
                                    onChange={(e) =>
                                        setData(
                                            'price',
                                            e.target.value
                                        )
                                    }
                                />

                                {errors.price && (
                                    <p className="text-sm text-red-500">
                                        {errors.price}
                                    </p>
                                )}

                            </div>

                            {}
                            <div className="space-y-2">

                                <Label htmlFor="stock">
                                    Stock
                                </Label>

                                <Input
                                    id="stock"
                                    type="number"
                                    min="0"
                                    value={data.stock}
                                    onChange={(e) =>
                                        setData(
                                            'stock',
                                            e.target.value
                                        )
                                    }
                                />

                                {errors.stock && (
                                    <p className="text-sm text-red-500">
                                        {errors.stock}
                                    </p>
                                )}

                            </div>

                        </div>

                        {}
                        <div className="space-y-2">

                            <Label htmlFor="status">
                                Statut
                            </Label>

                            <select
                                id="status"
                                value={data.status}
                                onChange={(e) =>
                                    setData(
                                        'status',
                                        e.target.value
                                    )
                                }
                                className="w-full rounded-md border px-3 py-2"
                            >

                                <option value="active">
                                    Actif
                                </option>

                                <option value="inactive">
                                    Inactif
                                </option>

                            </select>

                            {errors.status && (
                                <p className="text-sm text-red-500">
                                    {errors.status}
                                </p>
                            )}

                        </div>

                        {}
                        <div className="space-y-2">

                            <Label htmlFor="image">
                                Image du produit
                            </Label>

                            <Input
                                id="image"
                                type="file"
                                accept="image/jpeg,image/png,image/jpg,image/webp"
                                onChange={(e) =>
                                    setData(
                                        'image',
                                        e.target.files[0] ??
                                            null
                                    )
                                }
                            />

                            {errors.image && (
                                <p className="text-sm text-red-500">
                                    {errors.image}
                                </p>
                            )}

                        </div>

                        {}
                        {imagePreview && (
                            <div className="mt-4">

                                <p className="mb-2 text-sm font-medium">
                                    Image actuelle
                                </p>

                                <img
                                    src={imagePreview}
                                    alt={product.name}
                                    className="h-48 w-48 rounded-lg object-cover"
                                />

                            </div>
                        )}

                        <div className="space-y-3">
                            <div className="space-y-2">
                                <Label htmlFor="gallery_images">
                                    Images supplémentaires (5 maximum)
                                </Label>
                                <Input
                                    id="gallery_images"
                                    type="file"
                                    accept="image/jpeg,image/png,image/jpg,image/webp"
                                    multiple
                                    onChange={(event) =>
                                        setData(
                                            'gallery_images',
                                            Array.from(event.target.files ?? [])
                                        )
                                    }
                                />
                                <p className="text-sm text-muted-foreground">
                                    JPG, PNG ou WebP — 2 Mo maximum par image.
                                </p>
                                {errors.gallery_images && (
                                    <p role="alert" className="text-sm text-red-500">
                                        {errors.gallery_images}
                                    </p>
                                )}
                                {Object.entries(errors)
                                    .filter(([field]) => field.startsWith('gallery_images.'))
                                    .map(([field, message]) => (
                                        <p key={field} role="alert" className="text-sm text-red-500">
                                            {message}
                                        </p>
                                    ))}
                            </div>

                            {(product.gallery_images ?? []).length > 0 && (
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {(product.gallery_images ?? []).map((image) => {
                                        const isRemoved = data.gallery_images_to_remove.includes(image)

                                        return (
                                            <div key={image} className="space-y-2">
                                                <img
                                                    src={`/storage/${image}`}
                                                    alt={`${product.name} — image de galerie`}
                                                    className={`aspect-square w-full rounded-lg object-cover ${isRemoved ? 'opacity-40' : ''}`}
                                                />
                                                <button
                                                    type="button"
                                                    aria-pressed={isRemoved}
                                                    className="min-h-11 w-full rounded-md border px-3 text-sm font-medium hover:bg-muted"
                                                    onClick={() =>
                                                        setData(
                                                            'gallery_images_to_remove',
                                                            isRemoved
                                                                ? data.gallery_images_to_remove.filter((path) => path !== image)
                                                                : [...data.gallery_images_to_remove, image]
                                                        )
                                                    }
                                                >
                                                    {isRemoved ? 'Conserver cette image' : 'Retirer cette image'}
                                                </button>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}

                            {galleryPreviews.length > 0 && (
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {galleryPreviews.map(({ fileName, url }) => (
                                        <img
                                            key={`${fileName}-${url}`}
                                            src={url}
                                            alt={`Aperçu : ${fileName}`}
                                            className="aspect-square w-full rounded-lg object-cover"
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {}
                        {progress && (
                            <div className="mt-4">

                                <div className="mb-1 text-sm">
                                    Téléversement :{' '}
                                    {
                                        progress.percentage
                                    }
                                    %
                                </div>

                                <div className="h-2 w-full rounded bg-gray-200">

                                    <div
                                        className="h-2 rounded bg-black"
                                        style={{
                                            width: `${progress.percentage}%`,
                                        }}
                                    />

                                </div>

                            </div>
                        )}

                        {}
                        <div className="flex gap-3">

                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {processing
                                    ? 'Modification...'
                                    : 'Modifier le produit'}
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                asChild
                            >
                                <Link
                                    href={route(
                                        'admin.products.index'
                                    )}
                                >
                                    Annuler
                                </Link>
                            </Button>

                        </div>

                    </form>

                </CardContent>

            </Card>

        </div>
    )
}

Edit.layout = (page) => (
    <AppLayout>
        {page}
    </AppLayout>
)
