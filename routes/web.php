<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Teams\TeamInvitationController;
use App\Http\Middleware\EnsureTeamMembership;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::prefix('{current_team}')
    ->middleware(['auth', 'verified', EnsureTeamMembership::class])
    ->group(function () {
        Route::get('dashboard', DashboardController::class)->name('dashboard');
    });

Route::middleware(['auth'])->group(function () {
    Route::post('invitations/{invitation}/accept', [TeamInvitationController::class, 'accept'])->name('invitations.accept');
    Route::delete('invitations/{invitation}', [TeamInvitationController::class, 'decline'])->name('invitations.decline');
});

require __DIR__.'/settings.php';

Route::prefix('psgc')->middleware('auth')->group(function () {
    Route::get('regions', [\App\Http\Controllers\PsgcController::class, 'regions']);
    Route::get('regions/{region}/provinces', [\App\Http\Controllers\PsgcController::class, 'provinces']);
    Route::get('provinces/{province}/cities', [\App\Http\Controllers\PsgcController::class, 'cities']);
    Route::get('cities/{city}/barangays', [\App\Http\Controllers\PsgcController::class, 'barangays']);
});
Route::middleware('auth')->group(function () {
    Route::get('psgc/regions/{region}/cities', [\App\Http\Controllers\PsgcController::class, 'citiesByRegion']);
    Route::get('journey', [\App\Http\Controllers\JourneyController::class, 'index'])->name('journey');
    Route::resource('memories', \App\Http\Controllers\MemoryController::class)->except(['show']);
});