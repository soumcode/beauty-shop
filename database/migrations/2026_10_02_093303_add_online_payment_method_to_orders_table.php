<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_payment_method_check');
            DB::statement(
                "ALTER TABLE orders ADD CONSTRAINT orders_payment_method_check CHECK (payment_method IN ('cash_on_delivery', 'online'))"
            );

            return;
        }

        Schema::table('orders', function (Blueprint $table) {
            $table->enum('payment_method', [
                'cash_on_delivery',
                'online',
            ])->default('cash_on_delivery')->change();
        });
    }

    public function down(): void
    {
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_payment_method_check');
            DB::statement(
                "ALTER TABLE orders ADD CONSTRAINT orders_payment_method_check CHECK (payment_method = 'cash_on_delivery')"
            );

            return;
        }

        Schema::table('orders', function (Blueprint $table) {
            $table->enum('payment_method', [
                'cash_on_delivery',
            ])->default('cash_on_delivery')->change();
        });
    }
};
