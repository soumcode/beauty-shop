<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class AssignDriverBatchRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'driver_id' => ['required', 'integer', 'exists:users,id'],
            'order_ids' => ['required', 'array', 'min:2'],
            'order_ids.*' => ['required', 'integer', 'distinct', 'exists:orders,id'],
        ];
    }

    public function messages(): array
    {
        return [
            'driver_id.required' => 'Le livreur est requis.',
            'driver_id.exists' => 'Le livreur sélectionné est invalide.',
            'order_ids.required' => 'Au moins deux commandes doivent être sélectionnées.',
            'order_ids.min' => 'Veuillez sélectionner au moins deux commandes.',
            'order_ids.*.exists' => 'Une des commandes sélectionnées est invalide.',
        ];
    }
}
