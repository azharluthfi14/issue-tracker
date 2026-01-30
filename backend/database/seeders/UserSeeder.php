<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Test Manager',
            'email' => 'manager@test.com',
            'password' => Hash::make('password'),
            'role' => 'manager',
        ]);

        User::create([
            'name' => 'Test Engineer One',
            'email' => 'engineer1@test.com',
            'password' => Hash::make('password'),
            'role' => 'engineer'
        ]);

        User::create([
            'name' => 'Test Engineer Two',
            'email' => 'engineer2@test.com',
            'password' => bcrypt('password'),
            'role' => 'engineer',
        ]);
    }
}
