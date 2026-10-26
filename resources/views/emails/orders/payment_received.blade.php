<x-mail::message>
# Paiement confirmé, {{ $order->user->name }} !

Nous avons bien reçu le paiement de votre commande **#{{ $order->id }}**.

**Montant réglé :** {{ Number::format($order->total, 0, ',', ' ') }} FCFA

Vous pouvez consulter le détail et le suivi de votre commande depuis votre espace client.

<x-mail::button :url="route('client.orders.show', $order->id)">
Suivre ma commande
</x-mail::button>

Merci de votre confiance,<br>
L'équipe Beauty Shop
</x-mail::message>
