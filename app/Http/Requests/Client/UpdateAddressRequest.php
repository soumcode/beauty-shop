<?php

namespace App\Http\Requests\Client;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAddressRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'regex:/^(\+225|0)[0-9]{8,12}$/', 'max:30'],
            'city' => ['required', 'string', 'max:255'],
            'commune' => ['required', 'string', 'max:255'],
            'quartier' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:1000'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Le nom est requis.',
            'phone.required' => 'Le numéro de téléphone est requis.',
            'phone.regex' => 'Le numéro de téléphone doit être un numéro valide de Côte d\'Ivoire.',
            'city.required' => 'La ville est requise.',
            'commune.required' => 'La commune est requise.',
            'quartier.required' => 'Le quartier est requis.',
            'address.required' => 'L\'adresse précise est requise.',
        ];
    }
}
