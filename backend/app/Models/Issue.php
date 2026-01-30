<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Issue extends Model
{
    protected $fillable = [
        'project_id',
        'title',
        'description',
        'type',
        'status',
        'priority',
        'assigned_id',
        'working_hours'
    ];

    // Relation project
    public function project()
    {
        return $this->belongsTo(Project::class);
    }

    // Relation user assigned 
    public function assgined()
    {
        return $this->belongsTo(User::class, 'assigned_id');
    }
}
