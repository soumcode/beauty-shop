import { Head, Link } from '@inertiajs/react'
import { AlertTriangle, ArrowLeft } from 'lucide-react'
import PublicLayout from '@/layouts/PublicLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const legalPages = [
    ['cgv', 'Conditions générales de vente'],
    ['mentions-legales', 'Mentions légales'],
    ['confidentialite', 'Confidentialité'],
    ['livraison-retours', 'Livraison et retours'],
]

export default function Show({ document }) {
    return (
        <>
            <Head
                title={`${document.title} - Beauty Shop`}
                meta={{
                    description: `${document.title} de Beauty Shop. Version brouillon à valider.`,
                }}
            />
            <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
                <Button variant="ghost" asChild className="min-h-11">
                    <Link href={route('home')}>
                        <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                        Accueil
                    </Link>
                </Button>

                <header className="space-y-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                        Informations de la boutique
                    </p>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        {document.title}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Version de travail · Mise à jour le {document.updatedAt}
                    </p>
                </header>

                <Card className="border-amber-500/40 bg-amber-50 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100">
                    <CardContent className="flex gap-3 p-4 sm:p-5">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <div>
                            <p className="font-semibold">Brouillon à valider</p>
                            <p className="mt-1 text-sm leading-6">
                                Ces informations sont provisoires et ne remplacent pas une validation juridique.
                                Les éléments métier ou légaux non confirmés sont signalés comme tels.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <nav aria-label="Autres informations légales" className="flex flex-wrap gap-2">
                    {legalPages.filter(([slug]) => slug !== document.slug).map(([slug, label]) => (
                        <Button key={slug} variant="outline" asChild className="min-h-11">
                            <Link href={route('legal.show', slug)}>{label}</Link>
                        </Button>
                    ))}
                </nav>

                <article className="space-y-4">
                    {document.sections.map((section) => (
                        <section key={section.title} className="rounded-xl border bg-card p-5 sm:p-7">
                            <h2 className="text-xl font-semibold">{section.title}</h2>
                            <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
                                {section.paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        </section>
                    ))}
                </article>
            </main>
        </>
    )
}

Show.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
)
