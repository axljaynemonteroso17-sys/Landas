<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('memories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('title', 120);
            $table->text('note')->nullable();
            $table->date('visited_on')->nullable();
            $table->string('region_code', 9);
            $table->string('region_name');
            $table->string('province_code', 9)->nullable();
            $table->string('province_name')->nullable();
            $table->string('city_code', 9);
            $table->string('city_name');
            $table->timestamps();
            $table->index(['user_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('memories');
    }
};