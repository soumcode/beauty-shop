<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\WelcomeMail;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Affiche la page d'inscription (le formulaire React).
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Reçoit le formulaire d'inscription et crée le compte.
     */
    public function store(Request $request): RedirectResponse
    {
        // 1) Vérifier que les données du formulaire sont correctes.
        //    Si ce n'est pas le cas, Laravel renvoie automatiquement
        //    l'utilisateur au formulaire avec les messages d'erreur.
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        // 2) Créer le compte dans la base de données.
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        try {
            Mail::to($user->email)->send(new WelcomeMail($user));
        } catch (\Throwable $e) {
            Log::error("Échec de l'envoi de l'email de bienvenue à {$user->email} : ".$e->getMessage());
        }

        event(new Registered($user));

        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}
