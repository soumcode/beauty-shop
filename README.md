# Beauty Shop

Beauty Shop est une boutique en ligne de produits de beauté. Les clients peuvent parcourir le catalogue, passer commande et suivre leurs achats. L'application comprend également des espaces dédiés à l'administration de la boutique et à la gestion des livraisons.

## Fonctionnalités

### Boutique et espace client

- Catalogue avec recherche, catégories, pagination et fiches produit.
- Panier et commande avec adresse de livraison et code promotionnel.
- Paiement à la livraison ou paiement en ligne via GeniusPay. Le paiement en ligne ouvre le parcours de paiement hébergé par GeniusPay, où les moyens disponibles sont proposés au client.
- Historique, détails et suivi des commandes; annulation d'une commande lorsque son état le permet.
- Gestion du profil, du mot de passe et de plusieurs adresses de livraison, dont une adresse par défaut.
- Favoris et avis sur les produits déjà achetés et livrés.
- Notifications consultables dans l'espace client.
- Inscription, confirmation de l'adresse e-mail, connexion et réinitialisation du mot de passe.

### Administration

- Tableau de bord de la boutique.
- Création et gestion des produits et catégories.
- Suivi des stocks.
- Gestion des promotions et activation ou désactivation d'une promotion.
- Consultation et mise à jour des commandes.
- Affectation d'un livreur à une commande, individuellement ou en lot.
- Gestion des comptes livreurs.

### Espace livreur

- Consultation des livraisons assignées et de leurs détails.
- Mise à jour du statut d'une livraison.

Les accès sont protégés selon le rôle du compte : client, administrateur ou livreur. L'accès au paiement nécessite une adresse e-mail vérifiée.

## Technologies

- PHP 8.4 ou supérieur et Laravel 13.
- React 18, Inertia.js 3 et Tailwind CSS 4.
- Vite pour le développement et la compilation des ressources frontend.
- SQLite par défaut dans `.env.example`; MySQL et PostgreSQL sont également configurables via Laravel.
- Pest 5 pour les tests.

## Prérequis

- PHP 8.4+ avec les extensions requises par Laravel, notamment GD compilé avec le support WebP.
- [Composer](https://getcomposer.org/).
- [Node.js et npm](https://nodejs.org/).
- SQLite pour la configuration par défaut, ou un serveur MySQL/PostgreSQL.

## Installation en local

```bash
git clone https://github.com/soumcode/beauty-shop.git
cd beauty-shop

composer install
npm install

cp .env.example .env
php artisan key:generate
```

La configuration d'exemple utilise SQLite. Créez le fichier de base de données, puis exécutez les migrations et les données de démonstration :

```bash
touch database/database.sqlite
php artisan migrate --seed
```

Pour utiliser MySQL ou PostgreSQL, configurez `DB_CONNECTION` et les paramètres `DB_*` dans `.env` avant de lancer les migrations.

Dans un terminal, démarrez Laravel :

```bash
php artisan serve
```

Dans un second terminal, démarrez Vite :

```bash
npm run dev
```

Pour compiler les ressources frontend :

```bash
npm run build
```

## Déploiement et optimisation

Avant toute migration sur une installation SQLite existante, sauvegardez la base :

```bash
cp database/database.sqlite database/database.sqlite.bak
```

Puis, depuis la racine du projet :

```bash
composer install --no-dev --optimize-autoloader
npm ci
npm run build
php artisan storage:link
php artisan migrate --force
php artisan optimize
```

Configurez `APP_URL` avec l’URL publique HTTPS du site. Le sitemap `/sitemap.xml` et
`/robots.txt` utilisent cette adresse pour publier le lien absolu du sitemap. Les
images produit téléversées sont converties en WebP par GD ; l’extension PHP GD doit
donc être activée avec le support WebP sur PHP-FPM et dans la CLI. Aucun nouveau
paramètre `.env` n’est requis.

## Configuration des e-mails et des paiements

### E-mails

`.env.example` est configuré pour l'envoi SMTP avec Brevo. Renseignez dans `.env` votre identifiant SMTP et votre clé SMTP Brevo (et non une clé API), ainsi qu'une adresse d'expédition vérifiée dans Brevo. Pour le développement sans envoi réel, utilisez `MAIL_MAILER=log`; les messages seront écrits dans les journaux de l'application.

### GeniusPay

Le paiement en ligne nécessite un compte GeniusPay et les paramètres suivants dans `.env` :

```dotenv
GENIUSPAY_API_KEY=
GENIUSPAY_API_SECRET=
GENIUSPAY_WEBHOOK_SECRET=
GENIUSPAY_BASE_URL=https://geniuspay.ci/api/v1/merchant
GENIUSPAY_SUCCESS_URL=http://127.0.0.1:8000/paiement/succes
GENIUSPAY_ERROR_URL=http://127.0.0.1:8000/paiement/echec
GENIUSPAY_WEBHOOK_URL=http://127.0.0.1:8000/webhooks/geniuspay
```

Remplacez les valeurs d'exemple par celles fournies par GeniusPay. En production, les URL de retour et de webhook doivent pointer vers le domaine public HTTPS de l'application; une adresse `localhost` n'est pas accessible par le service de paiement.

## Tests

Lancer la suite de tests :

```bash
php artisan test
```

## Routes principales

| Espace | URL |
| --- | --- |
| Boutique | `/` ou `/produits` |
| Panier | `/panier` |
| Connexion et inscription | `/login` et `/register` |
| Espace client | `/dashboard` |
| Commandes du client | `/mes-commandes` |
| Administration | `/admin` |
| Espace livreur | `/livreur` |

Certaines pages nécessitent une connexion et les espaces d'administration et de livraison nécessitent le rôle correspondant.

## Structure du projet

- `app/Http/Controllers/Admin` : gestion de la boutique et des commandes.
- `app/Http/Controllers/Client` : fonctionnalités du compte client.
- `app/Http/Controllers/Livreur` : espace et livraisons des livreurs.
- `app/Models` : modèles Eloquent.
- `database/migrations` et `database/seeders` : schéma et données de démonstration.
- `resources/js/Pages` : pages React rendues avec Inertia.
- `resources/views` : vues Blade, notamment les e-mails.
- `routes/web.php` et `routes/auth.php` : routes de l'application.
