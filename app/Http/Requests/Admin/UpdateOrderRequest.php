<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'status' => ['sometimes', 'nullable', 'string', 'in:pending,confirmed,preparing,ready,out_for_delivery,delivered,cancelled'],
            'driver_id' => ['nullable', 'integer', 'exists:users,id'],
        ];
    }

    public function messages(): array
    {
        return [
            'status.required' => 'Le statut de la commande est requis.',
            'status.in' => 'Le statut sélectionné est invalide.',
            'driver_id.exists' => 'Le livreur sélectionné est invalide.',
        ];
    }
}
