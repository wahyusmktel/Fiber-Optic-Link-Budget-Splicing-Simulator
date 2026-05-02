<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('student_submissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('scenario_id')->constrained('scenarios')->cascadeOnDelete();
            $table->string('student_name');
            $table->decimal('total_loss_calculated', 8, 4)->comment('Calculated total loss in dB');
            $table->enum('status', ['pass', 'fail'])->comment('Pass if total_loss <= target_loss_limit');
            $table->json('configuration_json')->comment('Full config: wavelength, splice positions, connectors, etc.');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_submissions');
    }
};
