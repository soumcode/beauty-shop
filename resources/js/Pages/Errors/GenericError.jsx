import React from 'react';
import { Head } from '@inertiajs/react';
import { Button } from '@/Components/PrimaryButton'; // Adjusted based on available components
import { Link } from '@inertiajs/react';

export default function ErrorPage({ title, message }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full text-center bg-white p-8 rounded-2xl shadow-xl">
                <Head title={title} />
                <h1 className="text-6xl font-bold text-gray-900 mb-4">{title.split(' ')[0]}</h1>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">{title}</h2>
                <p className="text-gray-600 mb-8">{message}</p>
                <Link href="/" className="inline-block bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                    Retour à l'accueil
                </Link>
            </div>
        </div>
    );
}
