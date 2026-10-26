<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePromotionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'code' => ['required', 'string', 'max:50', 'unique:promotions,code,'.$this->promotion->id],
            'value' => ['required', 'numeric', 'min:0'],
            'type' => ['required', 'in:percentage,fixed'],
            'starts_at' => ['nullable', 'date'],
            'ends_at' => ['nullable', 'date', 'after_or_equal:starts_at'],
            'usage_limit' => ['nullable', 'integer', 'min:1'],
            'min_order_amount' => ['nullable', 'numeric', 'min:0'],
            'max_discount' => ['nullable', 'numeric', 'min:0'],
            'is_active' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'code.required' => 'Le code promo est requis.',
            'code.unique' => 'Ce code promo est déjà utilisé.',
            'value.required' => 'La valeur de la promotion est requise.',
            'type.required' => 'Le type de promotion est requis.',
            'type.in' => 'Le type doit être soit pourcentage, soit montant fixe.',
            'ends_at.after_or_equal' => 'La date de fin doit être après ou égale à la date de début.',
            'usage_limit.min' => 'La limite d\'utilisation doit être d\'au moins 1.',
        ];
    }
}
