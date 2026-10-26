<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveDeliveryZoneRequest;
use App\Models\DeliveryZone;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class DeliveryZoneController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/DeliveryZones/Index', [
            'zones' => DeliveryZone::query()
                ->orderBy('city')
                ->orderBy('commune')
                ->get(),
            'defaultDeliveryFee' => DeliveryZone::DEFAULT_DELIVERY_FEE,
        ]);
    }

    public function store(SaveDeliveryZoneRequest $request): RedirectResponse
    {
        DeliveryZone::create($request->validated());

        return redirect()
            ->route('admin.delivery-zones.index')
            ->with('success', 'Tarif de livraison ajouté.');
    }

    public function update(SaveDeliveryZoneRequest $request, DeliveryZone $deliveryZone): RedirectResponse
    {
        $deliveryZone->update($request->validated());

        return redirect()
            ->route('admin.delivery-zones.index')
            ->with('success', 'Tarif de livraison mis à jour.');
    }

    public function destroy(DeliveryZone $deliveryZone): RedirectResponse
    {
        $deliveryZone->delete();

        return redirect()
            ->route('admin.delivery-zones.index')
            ->with('success', 'Zone de livraison supprimée.');
    }
}
