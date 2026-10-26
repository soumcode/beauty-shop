@component('mail::message')
# Votre commande évolue !

Bonjour {{ $order->user->name }},

Nous avons une mise à jour concernant votre commande **#{{ $order->id }}**.

Le statut de votre commande est désormais : **{{ $statusLabels[$newStatus] ?? $newStatus }}**.

@if($newStatus === 'out_for_delivery')
**Bonne nouvelle !** Votre colis a été remis à notre livreur et arrive très bientôt chez vous.
@endif

@component('mail::button', ['url' => route('client.orders.show', $order->id), 'color' => 'primary'])
Voir les détails
@endcomponent

Merci de votre patience.

Cordialement,<br>
L'équipe Beauty Shop
@endcomponent
