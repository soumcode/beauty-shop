<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DeliveryZone extends Model
{
    public const DEFAULT_DELIVERY_FEE = 2000;

    protected $fillable = [
        'city',
        'commune',
        'delivery_fee',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'delivery_fee' => 'integer',
            'is_active' => 'boolean',
        ];
    }
}
