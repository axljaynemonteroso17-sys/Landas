<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\JourneyController;
use App\Http\Controllers\ExperienceController;
use App\Http\Controllers\PsgcController;
use App\Http\Controllers\Teams\TeamInvitationController;
use App\Http\Middleware\EnsureTeamMembership;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FeedController;
use App\Http\Controllers\LikeController;

Route::inertia('/', 'welcome')->name('home');

Route::prefix('{current_team}')
    ->middleware(['auth', 'verified', EnsureTeamMembership::class])
    ->group(function () {
        Route::get('dashboard', DashboardController::class)->name('dashboard');
    });

Route::middleware(['auth'])->group(function () {
    Route::post('invitations/{invitation}/accept', [TeamInvitationController::class, 'accept'])->name('invitations.accept');
    Route::delete('invitations/{invitation}', [TeamInvitationController::class, 'decline'])->name('invitations.decline');
    Route::get('feed', [FeedController::class, 'index'])->name('feed');
    Route::post('experiences/{experience}/like', [LikeController::class, 'toggle'])->name('experiences.like');
});

require __DIR__.'/settings.php';

Route::middleware('auth')->group(function () {
    Route::prefix('psgc')->group(function () {
        Route::get('regions', [PsgcController::class, 'regions']);
        Route::get('regions/{region}/provinces', [PsgcController::class, 'provinces']);
        Route::get('regions/{region}/cities', [PsgcController::class, 'citiesByRegion']);
        Route::get('provinces/{province}/cities', [PsgcController::class, 'cities']);
        Route::get('cities/{city}/barangays', [PsgcController::class, 'barangays']);
    });

    Route::get('journey', [JourneyController::class, 'index'])->name('journey');
    Route::resource('experiences', ExperienceController::class)->except(['show']);
});