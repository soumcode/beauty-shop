FROM node:22-alpine AS frontend

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM serversideup/php:8.4-fpm-nginx

USER root

RUN install-php-extensions gd pdo_pgsql

WORKDIR /var/www/html

COPY --chown=www-data:www-data . .
COPY --from=frontend --chown=www-data:www-data /app/public/build ./public/build

RUN mkdir -p \
        storage/framework/cache/data \
        storage/framework/sessions \
        storage/framework/views \
        storage/logs \
        bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

USER www-data

RUN composer install --no-dev --optimize-autoloader --no-interaction

ENV PORT=8080 \
    AUTORUN_ENABLED=true \
    AUTORUN_LARAVEL_MIGRATION_FORCE=true \
    AUTORUN_LARAVEL_STORAGE_LINK=true \
    AUTORUN_LARAVEL_OPTIMIZE=true

CMD ["sh", "-c", "if [ -n \"$ADMIN_BOOTSTRAP_PASSWORD\" ]; then php artisan app:bootstrap-admin; fi; exec /init"]

EXPOSE 8080
