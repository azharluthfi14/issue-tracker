<?php

namespace Database\Seeders;

use App\Models\Issue;
use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class IssueSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $engineers = User::where('role', 'engineer')->get();

        if ($engineers->isEmpty()) {
            $this->command->info('No engineer found, skip seeder');
            return;
        };

        $projects = Project::all();
        if ($projects->isEmpty()) {
            $this->command->info('No project found, skip project seed');
            return;
        };

        foreach ($projects as $project) {
            foreach ($engineers as $index => $engineer) {
                Issue::create([
                    'project_id'   => $project->id,
                    'title'        => 'Issue for ' . $engineer->name,
                    'description'  => 'Assigned specifically to ' . $engineer->name,
                    'type'         => $index % 2 === 0 ? 'bug' : 'improvement',
                    'status'       => 'open',
                    'priority'     => $index + 1,
                    'assigned_id'  => $engineer->id,
                    'working_hours' => 0,
                ]);
            }
        }
    }
}
