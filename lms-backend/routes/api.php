<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public authentication routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
    // User management routes (admin only)
    Route::middleware(['role:admin'])->group(function () {
        Route::apiResource('users', UserController::class)->except(['index']);
        Route::apiResource('courses', 'App\Http\Controllers\CourseController')->except(['index']);
        Route::post('courses/{course}/assign-teacher', ['App\Http\Controllers\CourseController', 'assignTeacher']);
    });

    Route::get('/users', [UserController::class, 'index']);
    Route::get('/courses', ['App\Http\Controllers\CourseController', 'index']);
    
    // Profile management (authenticated users can update their own profile)
    Route::put('/profile', function (Request $request) {
        return app(UserController::class)->update($request, $request->user()->id);
    });
});
