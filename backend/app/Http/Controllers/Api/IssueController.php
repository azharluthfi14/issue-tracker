<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Issue;
use App\Models\Project;
use Illuminate\Http\Request;

class IssueController extends Controller
{
    public function index(Project $project)
    {
        $user = request()->user();

        if ($user->isManager()) {
            return response()->json($project->issues);
        }

        return response()->json(
            $project->issues()->where('assigned_id', $user->id)->get()
        );
    }

    public function show(Issue $issue)
    {
        return response()->json($issue);
    }

    public function store(Request $request, Project $project)
    {
        $this->authorize('create', Issue::class);

        $data = $request->validate([
            'title' => 'required|string',
            'description' => 'nullable|string',
            'type' => 'required|string',
            'status' => 'required|string',
            'priority' => 'required|integer|min:1|max:5',
            'assigned_id' => 'required|exists:users,id',
        ]);


        return $project->issues()->create($data);
    }

    public function update(Request $request, Issue $issue)
    {

        $this->authorize('update', $issue);

        $user = request()->user();

        if ($user->isEngineer())

            $data = $request->validate([
                'status' => 'sometimes|string',
                'working_hours' => 'sometimes|numeric|min:0',
            ]);
        else {
            $data = $request->validate([
                'status' => 'sometimes|string',
                'working_hours' => 'sometimes|numeric|min:0',
                'priority' => 'sometimes|integer|min:1|max:5',
                'assigned_id' => 'sometimes|exists:users,id',
            ]);
        }
        $issue->update($data);

        return response()->json($issue);
    }
}
