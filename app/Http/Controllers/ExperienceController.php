<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use App\Services\PsgcService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExperienceController extends Controller
{
    public function index(Request $request, PsgcService $psgc)
    {
        $experiences = Experience::where('user_id', $request->user()->id)
            ->latest()
            ->paginate(6)
            ->through(fn (Experience $e) => [
                'id' => $e->id,
                'title' => $e->title,
                'note' => $e->note,
                'visited_on' => $e->visited_on?->format('M d, Y'),
                'location' => collect([$e->city_name, $e->province_name, $e->region_name])->filter()->implode(', '),
                // Step 5: flag places that no longer exist in PSGC
                'location_changed' => ! $psgc->exists('cities-municipalities', $e->city_code),
            ]);

        return Inertia::render('experiences/index', ['experiences' => $experiences]);
    }

    public function create()
    {
        return Inertia::render('experiences/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());

        Experience::create($data + ['user_id' => $request->user()->id]);

        return redirect('/experiences');
    }

    public function edit(Request $request, Experience $experience)
    {
        $this->authorizeOwner($request, $experience);

        return Inertia::render('experiences/edit', [
            'experience' => [
                'id' => $experience->id,
                'title' => $experience->title,
                'note' => $experience->note,
                'visited_on' => $experience->visited_on?->format('Y-m-d'),
                'region_code' => $experience->region_code,
                'region_name' => $experience->region_name,
                'province_code' => $experience->province_code,
                'province_name' => $experience->province_name,
                'city_code' => $experience->city_code,
                'city_name' => $experience->city_name,
            ],
        ]);
    }

    public function update(Request $request, Experience $experience)
    {
        $this->authorizeOwner($request, $experience);

        $experience->update($request->validate($this->rules()));

        return redirect('/experiences');
    }

    public function destroy(Request $request, Experience $experience)
    {
        $this->authorizeOwner($request, $experience);

        $experience->delete();

        return redirect('/experiences');
    }

    // Users may only touch their own records
    private function authorizeOwner(Request $request, Experience $experience): void
    {
        abort_unless($experience->user_id === $request->user()->id, 403);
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