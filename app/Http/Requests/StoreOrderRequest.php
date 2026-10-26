<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'address_id' => ['nullable', 'integer', 'exists:addresses,id'],
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'regex:/^(\+225|0)[0-9]{8,12}$/', 'max:30'],
            'city' => ['required', 'string', 'max:255'],
            'commune' => ['required', 'string', 'max:255'],
            'quartier' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:1000'],
            'payment_method' => ['nullable', 'in:cash_on_delivery,online'],
            'payment_provider' => ['nullable', 'in:wave_ci,orange_money_ci,mtn_money_ci'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.id' => ['required', 'integer', 'exists:products,id', 'distinct'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'promotion_code' => ['nullable', 'string', 'max:50'],
        ];
    }

    public function messages(): array
    {
        return [
            'address_id.exists' => 'L\'adresse sélectionnée est invalide.',
            'name.required' => 'Le nom est requis.',
            'phone.required' => 'Le numéro de téléphone est requis.',
            'phone.regex' => 'Le numéro de téléphone doit être un numéro valide de Côte d\'Ivoire.',
            'city.required' => 'La ville est requise.',
            'commune.required' => 'La commune est requise.',
            'quartier.required' => 'Le quartier est requis.',
            'address.required' => 'L\'adresse précise est requise.',
            'payment_method.in' => 'Mode de paiement invalide.',
            'payment_provider.in' => 'Prestataire de paiement invalide.',
            'items.required' => 'Le panier ne peut pas être vide.',
            'items.*.id.exists' => 'Un des produits sélectionnés est invalide.',
            'items.*.quantity.min' => 'La quantité doit être d\'au moins 1.',
            'promotion_code.max' => 'Le code promo est trop long.',
        ];
    }
}
