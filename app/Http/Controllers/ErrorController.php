<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class ErrorController extends Controller
{
    public function show(Request $request, string $code): HttpResponse
    {
        $codes = [
            '403' => [
                'title' => 'Accès refusé',
                'message' => 'Désolé, vous n\'avez pas l\'autorisation d\'accéder à cette page.',
                'component' => 'Errors/403',
            ],
            '404' => [
                'title' => 'Page non trouvée',
                'message' => 'La page que vous recherchez a été déplacée ou n\'existe plus.',
                'component' => 'Errors/404',
            ],
            '419' => [
                'title' => 'Session expirée',
                'message' => 'Votre session a expiré. Veuillez rafraîchir la page et réessayer.',
                'component' => 'Errors/419',
            ],
            '500' => [
                'title' => 'Erreur serveur',
                'message' => 'Une erreur inattendue est survenue. Notre équipe technique a été prévenue.',
                'component' => 'Errors/500',
            ],
        ];

        $error = $codes[$code] ?? $codes['500'];

        return Inertia::render($error['component'], [
            'title' => $error['title'],
            'message' => $error['message'],
        ])->toResponse($request)->setStatusCode((int) $code);
    }
}
