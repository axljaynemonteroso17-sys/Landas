<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use App\Services\PsgcService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JourneyController extends Controller
{
    public function index(Request $request, PsgcService $psgc)
    {
        $regions = collect($psgc->regions());
        $islandOf = $regions->pluck('islandGroupCode', 'code');
        $mine = Experience::where('user_id', $request->user()->id)->pluck('region_code');

        $story = [
            ['key' => 'luzon', 'title' => 'Chapter I: The Northern Gate', 'subtitle' => 'Luzon',
             'intro' => 'Our journey begins in the north, home to the capital, rice terraces and centuries of trade routes.'],
            ['key' => 'visayas', 'title' => 'Chapter II: The Heart Islands', 'subtitle' => 'Visayas',
             'intro' => 'We sail south across calm seas to the Visayas, the archipelago\'s heart of festivals, beaches and history.'],
            ['key' => 'mindanao', 'title' => 'Chapter III: The Land of Promise', 'subtitle' => 'Mindanao',
             'intro' => 'Our voyage ends in Mindanao, where rainforests, highlands and Caraga, our home region, meet the Pacific.'],
        ];

        $sections = collect($story)->map(fn ($s) => $s + [
            'regions' => $regions->where('islandGroupCode', $s['key'])->values()->all(),
            'experiences' => $mine->filter(fn ($code) => ($islandOf[$code] ?? null) === $s['key'])->count(),
        ])->all();

        return Inertia::render('journey/index', ['sections' => $sections]);
    }
}