<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FleetController;
use App\Http\Controllers\DriverController;
use App\Http\Controllers\InventoryController;


Route::get('/fleet', [FleetController::class, 'index']);
Route::post('/fleet', [FleetController::class, 'store']);
Route::put('/fleet/{id}', [FleetController::class, 'update']);
Route::delete('/fleet/{id}', [FleetController::class, 'destroy']);

Route::get('/drivers', [DriverController::class, 'index']);
Route::post('/drivers', [DriverController::class, 'store']);
Route::put('/drivers/{id}', [DriverController::class, 'update']);
Route::delete('/drivers/{id}', [DriverController::class, 'destroy']);

Route::get('/inventory', [InventoryController::class, 'index']);
Route::post('/inventory', [InventoryController::class, 'store']);
Route::put('/inventory/{id}', [InventoryController::class, 'update']);
Route::delete('/inventory/{id}', [InventoryController::class, 'destroy']);

// Settings & Database Management
Route::prefix('settings')->group(function () {
    Route::get('/database/stats', [\App\Http\Controllers\SettingsController::class, 'getDatabaseStats']);
    Route::post('/database/migrate', [\App\Http\Controllers\SettingsController::class, 'runMigrations']);
    Route::post('/database/seed', [\App\Http\Controllers\SettingsController::class, 'runSeeders']);
    Route::post('/database/reset', [\App\Http\Controllers\SettingsController::class, 'resetDatabase']);
});
