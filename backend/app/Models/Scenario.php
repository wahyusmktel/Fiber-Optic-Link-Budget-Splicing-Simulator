<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Scenario extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'target_loss_limit',
        'cable_length_km',
    ];

    protected $casts = [
        'target_loss_limit' => 'decimal:2',
        'cable_length_km' => 'decimal:2',
    ];

    /**
     * A scenario has many student submissions.
     */
    public function submissions(): HasMany
    {
        return $this->hasMany(StudentSubmission::class);
    }
}
