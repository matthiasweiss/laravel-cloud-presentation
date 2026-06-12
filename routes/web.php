<?php

use App\Enums\Presentation;
use App\Http\Controllers\PresentationController;
use App\Http\Controllers\ReactionController;
use Illuminate\Support\Facades\Route;

Route::post('/reactions', [ReactionController::class, 'store'])->name('reactions.store');

Route::get('/', [PresentationController::class, 'index'])->name('presentations.index');

Route::get('/presentations/{presentation}', [PresentationController::class, 'show'])->name('presentations.show');

Route::get('/presentations/{presentation}/reactions', [PresentationController::class, 'reactions'])->name('presentations.reactions');

Route::get('/presentations/{presentation}/slides/{slide}', [PresentationController::class, 'slide'])
    ->where('slide', '[0-9]+')
    ->name('presentations.slide');