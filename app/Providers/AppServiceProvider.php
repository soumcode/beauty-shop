<?php

namespace App\Providers;

use App\Models\Order;
use App\Observers\OrderObserver;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Order::observe(OrderObserver::class);

        // E-mail de confirmation d'adresse (envoyé à l'inscription), en français.
        VerifyEmail::toMailUsing(function (object $notifiable, string $url) {
            $minutes = config('auth.verification.expire', 60);

            return (new MailMessage)
                ->subject('Confirmez votre adresse e-mail - Beauty Shop')
                ->greeting("Bonjour {$notifiable->name},")
                ->line('Merci de vous être inscrit sur Beauty Shop. Pour confirmer que cette adresse e-mail est bien la vôtre, cliquez sur le bouton ci-dessous.')
                ->action('Confirmer mon adresse e-mail', $url)
                ->line("Ce lien est valable {$minutes} minutes.")
                ->line("Si vous n'êtes pas à l'origine de cette inscription, ignorez simplement cet e-mail : aucun compte ne sera activé.")
                ->salutation('L\'équipe Beauty Shop');
        });
    }
}
