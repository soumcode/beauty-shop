import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-muted p-1.5 sm:p-2">
            <div className="grid min-h-[calc(100dvh-0.75rem)] overflow-hidden rounded-[1.25rem] bg-background shadow-2xl shadow-black/10 sm:min-h-[calc(100dvh-1rem)] lg:grid-cols-[1.2fr_0.8fr]">
                <main className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-12 xl:px-20">
                    <div className="w-full max-w-[26rem] rounded-2xl bg-card p-6 sm:p-9 lg:shadow-[0_18px_55px_rgba(0,0,0,0.05)]">
                        <Link href={route('home')} className="mb-8 flex w-fit items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                            <img
                                src="/images/luxury-beautyshop-gold-emblem.webp"
                                alt=""
                                width="44"
                                height="44"
                                className="h-11 w-11 rounded-full border border-primary/20 object-cover"
                            />
                            <span className="font-heading text-xl font-semibold tracking-tight text-foreground">
                                Beauty Shop
                            </span>
                        </Link>
                        {children}
                    </div>
                </main>

                <aside className="relative hidden items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,_rgba(201,160,96,0.20),_transparent_42%),linear-gradient(145deg,_#fffaf2,_#f5ecde)] px-8 py-12 lg:flex">
                    <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/70" />
                    <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full border border-white/70" />
                    <div className="relative z-10 flex max-w-lg flex-col items-center text-center">
                        <svg
                            aria-label="Illustration d'une cliente avec son panier de beauté"
                            className="mb-7 w-full max-w-[34rem] grayscale sepia-[0.18]"
                            fill="none"
                            role="img"
                            viewBox="0 0 560 440"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <circle cx="337" cy="214" r="150" fill="#FBE0D5" />
                            <circle cx="337" cy="214" r="122" fill="#FDEAE2" />

                            <path d="M66 176h34l32 154h150l34-154H100" stroke="#674B4A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                            <path d="M104 198h198l-25 107H126l-22-107Z" fill="#FFF9F5" stroke="#674B4A" strokeLinejoin="round" strokeWidth="2" />
                            <path d="m115 244 178-1M121 274h165M154 201l12 102M202 201l2 102M249 201l-8 102" stroke="#D8B8AB" strokeWidth="2" />
                            <path d="M144 221h63v81h-46l-17-81Z" fill="#81E6C0" />
                            <path d="M220 239h48v63h-48z" fill="#3478E5" />
                            <path d="M223 230h43v9h-43z" fill="#225CC4" />
                            <path d="M233 249h20v34h-20z" fill="#5A92F1" />
                            <circle cx="157" cy="351" r="13" fill="#51404A" />
                            <circle cx="267" cy="351" r="13" fill="#51404A" />
                            <path d="M95 177h-43M93 192H34M300 177h34M309 192h54" stroke="#F3B59F" strokeLinecap="round" strokeWidth="2" />

                            <path d="M343 135c0-22 17-39 38-39s38 17 38 39v19h-76v-19Z" fill="#382D3F" />
                            <path d="M356 131c0-14 11-25 25-25h2c14 0 25 11 25 25v17c0 15-12 27-26 27s-26-12-26-27v-17Z" fill="#F6C2A8" />
                            <path d="M355 132c6-18 23-22 37-19 10 2 17 8 18 18-9-2로-15-6-20-12-7 9-19 14-35 13Z" fill="#382D3F" />
                            <path d="M350 178c10-7 22-10 32-10s24 3 34 10l17 19 14 83-27 14h-82l-15-13 12-82 15-21Z" fill="#F4775E" />
                            <path d="m355 181-15 18-13 69 12 7 24-63M407 181l17 17 13 62-9 10-21-54" fill="#F6C2A8" />
                            <path d="M354 278h64l8 61-9 31h-18l-9-61-5 59h-19l-9-32-11-58Z" fill="#312A3A" />
                            <path d="m365 361-3 24h17l5-23M411 361l2 24h17l-2-25" fill="#312A3A" />
                            <path d="M432 249h-39v45h39c6 0 10-4 10-10v-25c0-6-4-10-10-10Z" fill="#FFB89F" />
                            <path d="M391 249h41v8h-41z" fill="#F99B7E" />
                            <path d="M389 294h35" stroke="#E7836B" strokeLinecap="round" strokeWidth="3" />
                            <path d="M474 115h35M491 98v34M95 102h28M109 88v28M328 66h21M338 56v20" stroke="#F5B69F" strokeLinecap="round" strokeWidth="2" />
                            <path d="m82 333 8 17 16 7-16 7-8 17-7-17-17-7 17-7 7-17Z" fill="#F4775E" />
                            <circle cx="307" cy="322" r="5" fill="#F4775E" />
                        </svg>
                        <p className="font-heading text-2xl font-semibold tracking-tight text-[#2d1b12] xl:text-3xl">
                            Votre rituel beauté commence ici
                        </p>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                            Une sélection beauté pensée pour accompagner votre routine, chaque jour.
                        </p>
                        <Link
                            href={route('products.index')}
                            className="mt-6 inline-flex min-h-11 items-center rounded-full border border-primary/30 bg-white/70 px-5 text-sm font-semibold text-[#5d421f] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            Découvrir la boutique
                        </Link>
                    </div>
                </aside>
            </div>
        </div>
    );
}
