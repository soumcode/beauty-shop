import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Créer un compte" />

            <div className="flex flex-col">
                <p className="text-xs font-medium tracking-wide text-muted-foreground">
                    Bienvenue chez Beauty Shop
                </p>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground">
                    Créez votre compte
                </h1>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Inscrivez-vous pour profiter pleinement de votre boutique beauté.
                </p>

                <form onSubmit={submit} className="mt-7 flex flex-col gap-5">
                    <div className="space-y-2">
                        <InputLabel
                            htmlFor="name"
                            value="Nom complet"
                            className="text-xs font-medium text-foreground"
                        />
                        <TextInput
                            id="name"
                            name="name"
                            value={data.name}
                            className="mt-2 block w-full rounded-lg border-input bg-background px-4 py-3 text-sm text-foreground shadow-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                            autoComplete="name"
                            isFocused={true}
                            placeholder="Votre nom"
                            onChange={(e) => setData('name', e.target.value)}
                            required
                        />
                        <InputError message={errors.name} className="mt-1.5" />
                    </div>

                    <div className="space-y-2">
                        <InputLabel
                            htmlFor="email"
                            value="Adresse e-mail"
                            className="text-xs font-medium text-foreground"
                        />
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-2 block w-full rounded-lg border-input bg-background px-4 py-3 text-sm text-foreground shadow-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                            autoComplete="username"
                            placeholder="vous@exemple.com"
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        <InputError message={errors.email} className="mt-1.5" />
                    </div>

                    <div className="space-y-2">
                        <InputLabel
                            htmlFor="password"
                            value="Mot de passe"
                            className="text-xs font-medium text-foreground"
                        />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="mt-2 block w-full rounded-lg border-input bg-background px-4 py-3 text-sm text-foreground shadow-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                            autoComplete="new-password"
                            placeholder="8 caractères minimum"
                            onChange={(e) => setData('password', e.target.value)}
                            required
                        />
                        <InputError message={errors.password} className="mt-1.5" />
                    </div>

                    <div className="space-y-2">
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Confirmer le mot de passe"
                            className="text-xs font-medium text-foreground"
                        />
                        <TextInput
                            id="password_confirmation"
                            type="password"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="mt-2 block w-full rounded-lg border-input bg-background px-4 py-3 text-sm text-foreground shadow-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                            autoComplete="new-password"
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            required
                        />
                        <InputError
                            message={errors.password_confirmation}
                            className="mt-1.5"
                        />
                    </div>

                    <PrimaryButton
                        disabled={processing}
                        className="mt-2 w-full rounded-full py-3 text-sm font-bold transition-all hover:scale-[1.02] active:scale-95"
                    >
                        {processing ? 'Création en cours...' : 'Créer mon compte'}
                        {!processing && (
                            <svg
                                aria-hidden="true"
                                className="ml-2 h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M14 5l7 7m0 0-7 7m7-7H3"
                                />
                            </svg>
                        )}
                    </PrimaryButton>

                    <p className="pt-4 text-center text-sm text-muted-foreground">
                        Vous avez déjà un compte ?{' '}
                        <Link
                            href={route('login')}
                            className="font-bold text-primary hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            Connectez-vous
                        </Link>
                    </p>
                </form>
            </div>
        </GuestLayout>
    );
}
