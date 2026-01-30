<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;


class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $manager = User::where('role', 'manager')->first();

        if (!$manager) {
            $this->command->info('No manager found, skip seeder');
            return;
        }

        Project::create([
            'name' => 'Website Redesign',
            'manager_id' => $manager->id,
            'start_date' => now()->subDays(10),
            'end_date' => now()->addDays(20),
            'status' => 'in_progress',
        ]);
    }
}
