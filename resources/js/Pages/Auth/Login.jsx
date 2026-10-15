import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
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
                <p className="text-xs font-medium tracking-wide text-slate-500">
                    Heureux de vous revoir
                </p>
                <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">
                    Connectez-vous
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                    Accédez à votre espace et retrouvez vos produits préférés.
                </p>

                {status && (
                    <div className="mt-5 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="mt-7 flex flex-col gap-5">
                    <div>
                        <InputLabel htmlFor="email" value="Adresse e-mail" className="text-xs font-medium text-slate-700" />

                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-2 block w-full rounded-lg border-0 bg-rose-50/80 px-4 py-3 text-sm text-slate-900 shadow-none placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-brand-coral/50"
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
                            <InputLabel htmlFor="password" value="Mot de passe" className="text-xs font-medium text-slate-700" />
                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-xs text-slate-500 transition hover:text-brand-coral focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-coral"
                                >
                                    Mot de passe oublié ?
                                </Link>
                            )}
                        </div>
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="mt-2 block w-full rounded-lg border-0 bg-rose-50/80 px-4 py-3 text-sm text-slate-900 shadow-none focus:bg-white focus:ring-2 focus:ring-brand-coral/50"
                            autoComplete="current-password"
                            required
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <InputError message={errors.password} className="mt-1.5" />
                    </div>

                    <label className="flex items-center gap-2.5 text-sm text-slate-600">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            className="rounded border-slate-300 text-brand-coral focus:ring-brand-coral"
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        Rester connecté
                    </label>

                    <PrimaryButton disabled={processing} className="mt-1 w-full rounded-full py-3 text-xs">
                        {processing ? 'Connexion en cours...' : 'Se connecter'}
                        {!processing && (
                            <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0-7 7m7-7H3" />
                            </svg>
                        )}
                    </PrimaryButton>

                    <p className="pt-1 text-center text-xs text-slate-500">
                        Pas encore de compte ?{' '}
                        <Link
                            href={route('register')}
                            className="font-medium text-brand-coral hover:text-brand-coral/80 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-coral"
                        >
                            Créez-en un
                        </Link>
                    </p>
                </form>
            </div>
        </GuestLayout>
    );
}
