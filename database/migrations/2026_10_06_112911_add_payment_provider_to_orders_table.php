<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            Schema::table('orders', function (Blueprint $table) {
                $table->enum('payment_method', [
                    'cash_on_delivery',
                    'online',
                ])->default('cash_on_delivery')->change();
            });
        }

        Schema::table('orders', function (Blueprint $table) {
            $table->enum('payment_provider', [
                'wave_ci',
                'orange_money_ci',
                'mtn_money_ci',
            ])->nullable()->after('payment_method');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn('payment_provider');
        });

        if (DB::getDriverName() !== 'pgsql') {
            Schema::table('orders', function (Blueprint $table) {
                $table->enum('payment_method', [
                    'cash_on_delivery',
                    'online',
                ])->default('cash_on_delivery')->change();
            });
        }
    }
};
