<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StudentSubmission extends Model
{
    use HasFactory;

    protected $fillable = [
        'scenario_id',
        'student_name',
        'total_loss_calculated',
        'status',
        'configuration_json',
    ];

    protected $casts = [
        'configuration_json' => 'array',
        'total_loss_calculated' => 'decimal:4',
    ];

    /**
     * A submission belongs to a scenario.
     */
    public function scenario(): BelongsTo
    {
        return $this->belongsTo(Scenario::class);
    }
}
