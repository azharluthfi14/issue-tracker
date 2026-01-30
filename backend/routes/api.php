<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\IssueController;
use App\Http\Controllers\Api\ProjectController;
use Illuminate\Support\Facades\Route;


Route::post('/login', [AuthController::class, 'login']);


Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/projects', [ProjectController::class, 'index']);
    Route::get('/projects/{project}', [ProjectController::class, 'show']);
    Route::get('/projects/{project}/report', [ProjectController::class, 'report']);

    Route::get('/projects/{project}/issues', [IssueController::class, 'index']);
    Route::post('/projects/{project}/issues', [IssueController::class, 'store']);

    Route::get('/issues/{issue}', [IssueController::class, 'show']);
    Route::patch('/issues/{issue}', [IssueController::class, 'update']);
});
