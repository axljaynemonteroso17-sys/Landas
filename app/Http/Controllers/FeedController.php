<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FeedController extends Controller
{
    public function index(Request $request): Response
    {
        $userId = $request->user()->id;
        $region = $request->query('region');

        $posts = Experience::query()
            ->with('user:id,name')
            ->withCount('likes')
            ->withExists(['likes as liked' => fn ($q) => $q->where('experience_likes.user_id', $userId)])
            ->when($region, fn ($q) => $q->where('region_code', $region))
            ->orderByDesc('likes_count')
            ->latest()
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Experience $e) => [
                'id' => $e->id,
                'title' => $e->title,
                'note' => $e->note,
                'visited_on' => $e->visited_on?->toDateString() ?? $e->visited_on,
                'location' => collect([$e->city_name, $e->province_name, $e->region_name])->filter()->implode(', '),
                'author' => $e->user?->name ?? 'A traveler',
                'likes' => $e->likes_count,
                'liked' => (bool) $e->liked,
            ]);

        return Inertia::render('feed/index', [
            'posts' => $posts,
            'region' => $region,
        ]);
    }
}