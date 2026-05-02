<?php

use App\Http\Controllers\Api\CalculationController;
use App\Http\Controllers\Api\ScenarioController;
use App\Http\Controllers\Api\AuthController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Fiber Optic Link Budget & Splicing Simulator API
|
*/

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Scenario CRUD
    Route::apiResource('scenarios', ScenarioController::class);

    // Link Budget Calculation
    Route::post('/calculate', [CalculationController::class, 'calculate']);

    // Student Submissions
    Route::get('/submissions', [CalculationController::class, 'index']);
    Route::post('/submissions', [CalculationController::class, 'submit']);
});
