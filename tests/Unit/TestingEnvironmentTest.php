<?php

it('forces an isolated database configuration for tests', function () {
    expect(getenv('APP_ENV'))->toBe('testing')
        ->and(getenv('DB_CONNECTION'))->toBe('sqlite')
        ->and(getenv('DB_DATABASE'))->toBe(':memory:')
        ->and(getenv('DB_URL'))->toBe('')
        ->and(getenv('APP_CONFIG_CACHE'))->toBe('/tmp/beauty-shop-phpunit-config.php');
});
