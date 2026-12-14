<?php

namespace App\Http\Controllers;

use App\Models\Memory;
use App\Services\PsgcService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemoryController extends Controller
{
    public function index(Request $request, PsgcService $psgc)
    {
        $memories = Memory::where('user_id', $request->user()->id)
            ->latest()
            ->paginate(6)
            ->through(fn (Memory $m) => [
                'id' => $m->id,
                'title' => $m->title,
                'note' => $m->note,
                'visited_on' => $m->visited_on?->format('M d, Y'),
                'location' => collect([$m->city_name, $m->province_name, $m->region_name])->filter()->implode(', '),
                // Step 5: flag places that no longer exist in PSGC
                'location_changed' => ! $psgc->exists('cities-municipalities', $m->city_code),
            ]);

        return Inertia::render('memories/index', ['memories' => $memories]);
    }

    public function create()
    {
        return Inertia::render('memories/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());

        Memory::create($data + ['user_id' => $request->user()->id]);

        return redirect('/memories');
    }

    public function edit(Request $request, Memory $memory)
    {
        $this->authorizeOwner($request, $memory);

        return Inertia::render('memories/edit', [
            'memory' => [
                'id' => $memory->id,
                'title' => $memory->title,
                'note' => $memory->note,
                'visited_on' => $memory->visited_on?->format('Y-m-d'),
                'region_code' => $memory->region_code,
                'region_name' => $memory->region_name,
                'province_code' => $memory->province_code,
                'province_name' => $memory->province_name,
                'city_code' => $memory->city_code,
                'city_name' => $memory->city_name,
            ],
        ]);
    }

    public function update(Request $request, Memory $memory)
    {
        $this->authorizeOwner($request, $memory);

        $memory->update($request->validate($this->rules()));

        return redirect('/memories');
    }

    public function destroy(Request $request, Memory $memory)
    {
        $this->authorizeOwner($request, $memory);

        $memory->delete();

        return redirect('/memories');
    }

    // Users may only touch their own records
    private function authorizeOwner(Request $request, Memory $memory): void
    {
        abort_unless($memory->user_id === $request->user()->id, 403);
    }

    private function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:120'],
            'note' => ['nullable', 'string', 'max:1000'],
            'visited_on' => ['nullable', 'date', 'before_or_equal:today'],
            'region_code' => ['required', 'digits:9'],
            'region_name' => ['required', 'string', 'max:255'],
            'province_code' => ['nullable', 'digits:9'],
            'province_name' => ['nullable', 'string', 'max:255'],
            'city_code' => ['required', 'digits:9'],
            'city_name' => ['required', 'string', 'max:255'],
        ];
    }
}