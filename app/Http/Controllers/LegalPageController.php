<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class LegalPageController extends Controller
{
    public function __invoke(string $slug): Response
    {
        $updatedAt = now()->format('d/m/Y');

        $documents = [
            'cgv' => [
                'title' => 'Conditions générales de vente',
                'updatedAt' => $updatedAt,
                'sections' => [
                    [
                        'title' => 'État de ce document',
                        'paragraphs' => [
                            'Ce texte est un brouillon de travail, publié pour relecture. Il ne constitue pas encore les conditions définitives de vente.',
                        ],
                    ],
                    [
                        'title' => 'Commandes',
                        'paragraphs' => [
                            'Le client sélectionne les produits disponibles, renseigne ses coordonnées et son adresse de livraison, puis confirme sa commande.',
                            'La disponibilité et le montant final sont récapitulés avant validation. La commande est soumise aux vérifications de disponibilité du stock.',
                        ],
                    ],
                    [
                        'title' => 'Prix et paiement',
                        'paragraphs' => [
                            'Les prix sont indiqués en FCFA. Les frais de livraison applicables sont présentés au récapitulatif de commande.',
                            'Le paiement peut être effectué à la livraison ou en ligne via le prestataire de paiement proposé lors de la commande.',
                        ],
                    ],
                    [
                        'title' => 'Annulation et réclamations',
                        'paragraphs' => [
                            'Les possibilités d’annulation dépendent de l’état de préparation de la commande et des options disponibles dans l’espace client.',
                            'Les modalités définitives de réclamation et de résolution des litiges restent à préciser avant publication de la version finale.',
                        ],
                    ],
                ],
            ],
            'mentions-legales' => [
                'title' => 'Mentions légales',
                'updatedAt' => $updatedAt,
                'sections' => [
                    [
                        'title' => 'Éditeur du site',
                        'paragraphs' => [
                            'Le nom légal ou la raison sociale, l’adresse professionnelle et les références d’immatriculation de l’éditeur n’ont pas été communiqués.',
                            'Ces informations doivent être vérifiées et complétées avant que cette page puisse être considérée comme des mentions légales définitives.',
                        ],
                    ],
                    [
                        'title' => 'Contact',
                        'paragraphs' => [
                            'Le service client peut être contacté depuis la page Contact. Le numéro WhatsApp affiché dépend de la configuration du site.',
                        ],
                    ],
                    [
                        'title' => 'Hébergement et publication',
                        'paragraphs' => [
                            'Les informations précises sur l’hébergeur et l’éditeur technique restent à valider avant publication définitive.',
                        ],
                    ],
                ],
            ],
            'confidentialite' => [
                'title' => 'Politique de confidentialité',
                'updatedAt' => $updatedAt,
                'sections' => [
                    [
                        'title' => 'Données utilisées',
                        'paragraphs' => [
                            'Le site traite les informations nécessaires au compte client, notamment le nom et l’adresse e-mail, ainsi que les coordonnées et l’adresse de livraison fournies pour une commande.',
                            'Les commandes et leurs lignes, les statuts de paiement et de livraison sont enregistrés afin de permettre leur traitement et leur suivi.',
                        ],
                    ],
                    [
                        'title' => 'Finalités et prestataires',
                        'paragraphs' => [
                            'Ces données sont utilisées pour gérer les comptes, préparer et livrer les commandes, répondre aux demandes et envoyer les messages transactionnels liés à une commande.',
                            'Les paiements en ligne sont initiés auprès de GeniusPay. Le site conserve les références et statuts nécessaires au suivi du paiement ; les données de carte ne sont pas demandées dans le formulaire de la boutique.',
                        ],
                    ],
                    [
                        'title' => 'Accès et demandes',
                        'paragraphs' => [
                            'Le client peut consulter et mettre à jour les informations de son compte depuis son espace personnel, lorsque ces fonctions sont disponibles.',
                            'Pour toute question relative aux données personnelles, contactez Beauty Shop depuis la page Contact.',
                        ],
                    ],
                    [
                        'title' => 'Conservation et validation',
                        'paragraphs' => [
                            'Les durées de conservation, les coordonnées du responsable de traitement et les modalités juridiques applicables doivent être confirmées par l’éditeur avant publication définitive.',
                        ],
                    ],
                ],
            ],
            'livraison-retours' => [
                'title' => 'Livraison et retours',
                'updatedAt' => $updatedAt,
                'sections' => [
                    [
                        'title' => 'Zones et frais de livraison',
                        'paragraphs' => [
                            'Les zones de livraison disponibles et leurs tarifs sont administrés par la boutique. Le montant applicable est affiché au récapitulatif avant la confirmation de la commande.',
                            'Pour une zone sans tarif dédié, le tarif standard actuellement configuré est de 2 000 FCFA. Une zone désactivée ne peut pas être sélectionnée pour une livraison.',
                        ],
                    ],
                    [
                        'title' => 'Délais et suivi',
                        'paragraphs' => [
                            'Le client peut consulter l’avancement de sa commande depuis son espace personnel. Les délais de livraison précis doivent être confirmés par la boutique au moment de la commande.',
                        ],
                    ],
                    [
                        'title' => 'Demande de retour — proposition à valider',
                        'paragraphs' => [
                            'La boutique a indiqué un délai souhaité de 7 jours pour les demandes de retour après réception. Cette proposition est affichée ici comme brouillon et ne précise pas encore les critères d’éligibilité, les frais de retour ni les modalités de remboursement.',
                            'Ces conditions doivent être confirmées avant publication de la politique définitive. Pour une question sur une commande, contactez la boutique depuis la page Contact.',
                        ],
                    ],
                ],
            ],
        ];

        abort_unless(array_key_exists($slug, $documents), 404);

        return Inertia::render('Legal/Show', [
            'document' => [
                ...$documents[$slug],
                'slug' => $slug,
                'status' => 'draft',
            ],
        ]);
    }
}
