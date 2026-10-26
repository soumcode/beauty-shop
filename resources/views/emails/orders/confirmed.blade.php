@component('mail::message')
# Merci pour votre commande, {{ $order->user->name }} !

Nous avons le plaisir de vous confirmer que votre commande **#{{ $order->id }}** a été enregistrée avec succès. Notre équipe prépare déjà vos produits avec le plus grand soin.

**Résumé de votre commande :**
- **Total :** {{ Number::format($order->total, 0, ',', ' ') }} FCFA
- **Adresse de livraison :** {{ $order->delivery_address }}, {{ $order->delivery_commune }}

Vous pouvez suivre l'avancement de votre livraison depuis votre espace client.

@component('mail::button', ['url' => route('client.orders.show', $order->id), 'color' => 'primary'])
Suivre ma commande
@endcomponent

Merci de nous avoir fait confiance pour votre rituel beauté.

Cordialement,<br>
L'équipe Beauty Shop
@endcomponent
