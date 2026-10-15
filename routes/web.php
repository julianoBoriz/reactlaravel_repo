<?php

use Illuminate\Support\Facades\Route;


Route::inertia('/', 'welcome')->name('home');

Route::get('/home', function() {
    return inertia('Home');
});
