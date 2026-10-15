<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::inertia('/', 'welcome')->name('home');

Route::get('/home', function() {
    return Inertia::render('Home', ['name' => 'Isaac']);
});
