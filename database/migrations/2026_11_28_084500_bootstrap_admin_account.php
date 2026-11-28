<?php

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $name = getenv('ADMIN_BOOTSTRAP_NAME');
        $email = getenv('ADMIN_BOOTSTRAP_EMAIL');
        $password = getenv('ADMIN_BOOTSTRAP_PASSWORD');

        if (! is_string($name) || trim($name) === ''
            || ! is_string($email) || filter_var($email, FILTER_VALIDATE_EMAIL) === false
            || ! is_string($password) || strlen($password) < 8) {
            throw new RuntimeException('Administrator bootstrap settings are missing or invalid.');
        }

        DB::transaction(function () use ($name, $email, $password): void {
            $user = User::query()->where('email', $email)->first();

            $attributes = [
                'name' => $name,
                'password' => $password,
                'role' => 'admin',
                'email_verified_at' => now(),
            ];

            if ($user instanceof User) {
                $user->update($attributes);

                return;
            }

            User::query()->create([
                ...$attributes,
                'email' => $email,
            ]);
        });
    }

    public function down(): void
    {
    }
};
