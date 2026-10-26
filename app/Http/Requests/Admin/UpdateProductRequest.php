<?php

namespace App\Http\Requests\Admin;

use App\Models\Product;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'category_id' => ['required', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:products,slug,'.$this->product->id],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'status' => ['required', 'in:active,inactive'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'dimensions:max_width=5000,max_height=5000', 'max:2048'],
            'gallery_images' => ['nullable', 'array', 'max:5'],
            'gallery_images.*' => ['image', 'mimes:jpeg,png,jpg,webp', 'dimensions:max_width=5000,max_height=5000', 'max:2048'],
            'gallery_images_to_remove' => ['nullable', 'array'],
            'gallery_images_to_remove.*' => [
                'string',
                'distinct',
                Rule::in($this->route('product')?->gallery_images ?? []),
            ],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $product = $this->route('product');

                if (! $product instanceof Product) {
                    return;
                }

                if ($validator->errors()->isNotEmpty()) {
                    return;
                }

                $currentImages = $product->gallery_images ?? [];
                $imagesToRemove = $this->input('gallery_images_to_remove', []) ?? [];
                $newImages = $this->file('gallery_images', []) ?? [];

                if (! is_array($imagesToRemove) || ! is_array($newImages)) {
                    return;
                }

                $imagesToRemove = array_intersect($imagesToRemove, $currentImages);
                $newImageCount = count($newImages);

                if (count($currentImages) - count($imagesToRemove) + $newImageCount > 5) {
                    $validator->errors()->add(
                        'gallery_images',
                        'La galerie peut contenir jusqu’à cinq images supplémentaires.'
                    );
                }
            },
        ];
    }

    public function messages(): array
    {
        return [
            'category_id.required' => 'La catégorie est requise.',
            'category_id.exists' => 'La catégorie sélectionnée est invalide.',
            'name.required' => 'Le nom du produit est requis.',
            'name.max' => 'Le nom ne peut pas dépasser 255 caractères.',
            'slug.required' => 'Le slug est requis.',
            'slug.unique' => 'Ce slug est déjà utilisé.',
            'price.required' => 'Le prix est requis.',
            'price.numeric' => 'Le prix doit être un nombre.',
            'price.min' => 'Le prix ne peut pas être négatif.',
            'stock.required' => 'Le stock est requis.',
            'stock.integer' => 'Le stock doit être un nombre entier.',
            'stock.min' => 'Le stock ne peut pas être négatif.',
            'status.required' => 'Le statut est requis.',
            'status.in' => 'Le statut doit être actif ou inactif.',
            'image.image' => 'Le fichier doit être une image.',
            'image.mimes' => 'L\'image doit être au format jpeg, png, jpg ou webp.',
            'image.max' => 'L\'image ne doit pas dépasser 2 Mo.',
            'image.dimensions' => 'Les dimensions de l’image ne doivent pas dépasser 5 000 × 5 000 pixels.',
            'gallery_images.max' => 'Vous pouvez ajouter jusqu’à cinq images supplémentaires.',
            'gallery_images.*.image' => 'Chaque fichier supplémentaire doit être une image.',
            'gallery_images.*.mimes' => 'Les images doivent être au format jpeg, png, jpg ou webp.',
            'gallery_images.*.dimensions' => 'Les dimensions d’une image ne doivent pas dépasser 5 000 × 5 000 pixels.',
            'gallery_images.*.max' => 'Chaque image ne doit pas dépasser 2 Mo.',
            'gallery_images_to_remove.*.in' => 'Cette image ne peut pas être supprimée de cette galerie.',
        ];
    }
}
