<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class BootstrapAdministrator extends Command
{
    protected $signature = 'app:bootstrap-admin';

    protected $description = 'Creates or updates the configured initial administrator account';

    public function handle(): int
    {
        $name = getenv('ADMIN_BOOTSTRAP_NAME');
        $email = getenv('ADMIN_BOOTSTRAP_EMAIL');
        $password = getenv('ADMIN_BOOTSTRAP_PASSWORD');

        if (! is_string($name) || trim($name) === ''
            || ! is_string($email) || filter_var($email, FILTER_VALIDATE_EMAIL) === false
            || ! is_string($password) || strlen($password) < 8) {
            $this->error('Administrator bootstrap settings are missing or invalid.');

            return self::FAILURE;
        }

        User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => $password,
                'role' => 'admin',
                'email_verified_at' => now(),
            ],
        );

        $this->info('Administrator account is ready.');

        return self::SUCCESS;
    }
}
