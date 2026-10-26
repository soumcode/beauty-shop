<?php

namespace App\Http\Requests\Admin;

use App\Models\DeliveryZone;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveDeliveryZoneRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $deliveryZone = $this->route('delivery_zone');

        return [
            'city' => [
                'required',
                'string',
                'max:120',
                Rule::unique('delivery_zones')
                    ->where('commune', $this->input('commune'))
                    ->ignore($deliveryZone instanceof DeliveryZone ? $deliveryZone->id : null),
            ],
            'commune' => ['required', 'string', 'max:120'],
            'delivery_fee' => ['required', 'integer', 'min:0', 'max:1000000'],
            'is_active' => ['required', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'city.required' => 'La ville est obligatoire.',
            'city.max' => 'La ville ne peut pas dépasser 120 caractères.',
            'city.unique' => 'Une zone existe déjà pour cette ville et cette commune.',
            'commune.required' => 'La commune est obligatoire.',
            'commune.max' => 'La commune ne peut pas dépasser 120 caractères.',
            'delivery_fee.required' => 'Les frais de livraison sont obligatoires.',
            'delivery_fee.integer' => 'Les frais de livraison doivent être un montant entier en FCFA.',
            'delivery_fee.min' => 'Les frais de livraison ne peuvent pas être négatifs.',
            'delivery_fee.max' => 'Les frais de livraison ne peuvent pas dépasser 1 000 000 FCFA.',
            'is_active.required' => 'Le statut de la zone est obligatoire.',
            'is_active.boolean' => 'Le statut de la zone est invalide.',
        ];
    }
}
