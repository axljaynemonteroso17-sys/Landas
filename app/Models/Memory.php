<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Memory extends Model
{
    protected $fillable = [
        'user_id', 'title', 'note', 'visited_on',
        'region_code', 'region_name',
        'province_code', 'province_name',
        'city_code', 'city_name',
    ];

    protected function casts(): array
    {
        return ['visited_on' => 'date'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}