import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function Login({ status, canResetPassword }) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Connexion" />

            <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground">
                    Heureux de vous revoir
                </p>
                <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight text-foreground">
                    Connectez-vous
                </h1>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Accédez à votre espace et retrouvez vos produits préférés.
                </p>

                {status && (
                    <div role="status" className="mt-5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-medium text-foreground">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="mt-7 flex flex-col gap-5">
                    <div>
                        <InputLabel htmlFor="email" value="Adresse e-mail" className="text-xs font-medium text-foreground" />

                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-2 block min-h-11 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground shadow-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
                            autoComplete="username"
                            isFocused={true}
                            placeholder="vous@exemple.com"
                            required
                            onChange={(e) => setData('email', e.target.value)}
                        />

                        <InputError message={errors.email} className="mt-1.5" />
                    </div>

                    <div>
                        <div className="flex items-center justify-between gap-3">
                            <InputLabel htmlFor="password" value="Mot de passe" className="text-xs font-medium text-foreground" />
                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-xs text-primary underline-offset-4 transition hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    Mot de passe oublié ?
                                </Link>
                            )}
                        </div>
                        <div className="relative mt-2">
                            <TextInput
                                id="password"
                                type={isPasswordVisible ? 'text' : 'password'}
                                name="password"
                                value={data.password}
                                className="block min-h-11 w-full rounded-lg border border-input bg-background px-4 py-3 pr-12 text-sm text-foreground shadow-none focus:ring-2 focus:ring-ring"
                                autoComplete="current-password"
                                required
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            <button
                                type="button"
                                onClick={() => setIsPasswordVisible((visible) => !visible)}
                                aria-label={isPasswordVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                                aria-pressed={isPasswordVisible}
                                className="absolute inset-y-0 right-0 flex items-center px-4 text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                            >
                                {isPasswordVisible ? (
                                    <EyeOff aria-hidden="true" className="h-4 w-4" />
                                ) : (
                                    <Eye aria-hidden="true" className="h-4 w-4" />
                                )}
                            </button>
                        </div>
                        <InputError message={errors.password} className="mt-1.5" />
                    </div>

                    <label className="flex min-h-11 items-center gap-2.5 text-sm text-muted-foreground">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            className="rounded border-input text-primary focus:ring-ring"
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        Rester connecté
                    </label>

                    <PrimaryButton disabled={processing} className="mt-1 min-h-12 w-full rounded-full py-3 text-sm">
                        {processing ? 'Connexion en cours...' : 'Se connecter'}
                        {!processing && (
                            <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0-7 7m7-7H3" />
                            </svg>
                        )}
                    </PrimaryButton>

                    <p className="pt-1 text-center text-xs text-muted-foreground">
                        Pas encore de compte ?{' '}
                        <Link
                            href={route('register')}
                            className="font-semibold text-primary hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            Créez-en un
                        </Link>
                    </p>
                </form>
            </div>
        </GuestLayout>
    );
}
