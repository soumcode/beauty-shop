<x-mail::message>
# Nouvelle connexion détectée

Bonjour {{ $user->name }},

Ceci est une notification pour vous informer qu'une nouvelle connexion a été effectuée sur votre compte Beauty Shop.

**Détails de la connexion :**
- **Date :** {{ now()->format('d/m/Y H:i') }}
- **Compte :** {{ $user->email }}

Si c'est vous, vous pouvez ignorer cet email. Si vous ne reconnaissez pas cette activité, nous vous recommandons de changer votre mot de passe immédiatement pour sécuriser votre compte.

Merci,

L'équipe Beauty Shop
</x-mail::message>
