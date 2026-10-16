<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::inertia('/welcome', 'welcome')->name('home');

Route::get('/', function() {
    return Inertia::render('Home', ['user' => 'Isaac']);
});
Route::get('/teste', function(){
    return Inertia::render('teste');
});