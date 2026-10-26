<?php

use Inertia\Testing\AssertableInertia as Assert;

test('public legal pages are available and explicitly marked as drafts', function (string $slug, string $title) {
    $this->get(route('legal.show', $slug))
        ->assertInertia(fn (Assert $page) => $page
            ->component('Legal/Show', false)
            ->where('document.slug', $slug)
            ->where('document.title', $title)
            ->where('document.status', 'draft')
            ->has('document.sections'));
})->with([
    'sales terms' => ['cgv', 'Conditions générales de vente'],
    'legal notice' => ['mentions-legales', 'Mentions légales'],
    'privacy' => ['confidentialite', 'Politique de confidentialité'],
    'delivery and returns' => ['livraison-retours', 'Livraison et retours'],
]);

test('delivery and returns draft includes the proposed seven-day request period', function () {
    $this->get(route('legal.show', 'livraison-retours'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('document.status', 'draft')
            ->where('document.sections.2.paragraphs.0', 'La boutique a indiqué un délai souhaité de 7 jours pour les demandes de retour après réception. Cette proposition est affichée ici comme brouillon et ne précise pas encore les critères d’éligibilité, les frais de retour ni les modalités de remboursement.'));
});

test('unknown legal pages return not found', function () {
    $this->get('/informations-legales/unknown')
        ->assertNotFound();
});
