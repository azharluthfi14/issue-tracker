<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{

    protected $fillable = [
        'name',
        'manager_id',
        'start_date',
        'end_date',
        'status'
    ];

    public function issues(): HasMany
    {
        return $this->hasMany(Issue::class);
    }

    public function manager()
    {
        return $this->belongsTo(User::class, 'manager_id');
    }
}
