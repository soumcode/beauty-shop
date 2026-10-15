<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class LoginNotificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public User $user)
    {
        //
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Alerte de sécurité : Nouvelle connexion à votre compte Beauty Shop',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.login',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
