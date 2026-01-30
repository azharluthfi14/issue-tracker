<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;


class ProjectController extends Controller
{
    public function index()
    {
        $this->authorize('viewAny', Project::class);

        $user = request()->user();

        if ($user->isManager()) {
            return Project::with('issues')->get();
        }

        return Project::whereHas(
            'issues',
            fn($q) =>
            $q->where('assigned_id', $user->id)
        )->with('issues')->get();
    }

    public function show(Project $project)
    {
        $this->authorize('view', $project);

        return $project->load('issues');
    }

    public function report(Project $project)
    {
        $this->authorize('view', $project);

        $issues = $project->issues()->with('assgined:id,name,email')->get()->map(function ($issue) {
            return [
                'id' => $issue->id,
                'title' => $issue->title,
                'type' => $issue->type,
                'status' => $issue->status,
                'assigned_engineer' => $issue->assigned,
                'total_working_hours' => $issue->working_hours ?? 0,
            ];
        });

        return response()->json([
            'project' => [
                'id' => $project->id,
                'name' => $project->name
            ],
            'issues' => $issues,
        ]);
    }
}
