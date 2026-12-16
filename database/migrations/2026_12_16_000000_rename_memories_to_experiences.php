<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Keep existing data: rename the old table if it is still called "memories"
        if (Schema::hasTable('memories') && ! Schema::hasTable('experiences')) {
            Schema::rename('memories', 'experiences');
        }

        // Safety net: build the table if neither one exists
        if (! Schema::hasTable('experiences')) {
            Schema::create('experiences', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->string('title');
                $table->text('note')->nullable();
                $table->date('visited_on')->nullable();
                $table->string('region_code')->nullable();
                $table->string('region_name')->nullable();
                $table->string('province_code')->nullable();
                $table->string('province_name')->nullable();
                $table->string('city_code')->nullable();
                $table->string('city_name')->nullable();
                $table->timestamps();
            });
        }

        // The old likes table pointed at memories, so replace it
        Schema::dropIfExists('memory_likes');

        if (! Schema::hasTable('experience_likes')) {
            Schema::create('experience_likes', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->foreignId('experience_id')->constrained('experiences')->cascadeOnDelete();
                $table->timestamps();

                $table->unique(['user_id', 'experience_id']);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('experience_likes');
    }
};