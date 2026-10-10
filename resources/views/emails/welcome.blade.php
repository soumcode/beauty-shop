<x-mail::message>
# Bienvenue chez {{ $user->name }} !

Merci d'avoir rejoint Beauty Shop. Nous sommes ravis de vous compter parmi nous.

Vous pouvez maintenant explorer nos produits de beauté et profiter de nos offres exclusives.

<x-mail::button :url="route('dashboard')">
Accéder à mon compte
</x-mail::button>

Si vous avez des questions, n'hésitez pas à répondre à cet email.

Cordialement,<br>
L'équipe Beauty Shop
</x-mail::message>
