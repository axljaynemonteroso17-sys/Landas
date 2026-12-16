<?php

use App\Models\Experience;
use App\Models\User;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

function experiencePayload(array $overrides = []): array
{
    return array_merge([
        'title' => 'Sunrise at Siargao',
        'note' => 'Surfing at Cloud 9.',
        'visited_on' => '2026-01-10',
        'region_code' => '160000000',
        'region_name' => 'Caraga',
        'province_code' => '166700000',
        'province_name' => 'Surigao del Norte',
        'city_code' => '166714000',
        'city_name' => 'General Luna',
    ], $overrides);
}

function makeExperience(User $user, array $overrides = []): Experience
{
    return Experience::create(experiencePayload($overrides) + ['user_id' => $user->id]);
}

// Never hit the real PSGC API in tests.
function fakePsgc(int $status = 200): void
{
    Http::fake(['psgc.gitlab.io/*' => Http::response($status === 200 ? ['code' => 'x'] : '', $status)]);
}

test('guests are redirected to login', function () {
    $this->get('/experiences')->assertRedirect(route('login'));
    $this->post('/experiences', experiencePayload())->assertRedirect(route('login'));
});

test('users can create an experience', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/experiences', experiencePayload())
        ->assertRedirect('/experiences');

    $this->assertDatabaseHas('experiences', [
        'user_id' => $user->id,
        'title' => 'Sunrise at Siargao',
        'city_code' => '166714000',
    ]);
});

test('title, region and city are required', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/experiences', experiencePayload(['title' => '', 'region_code' => '', 'city_code' => '']))
        ->assertSessionHasErrors(['title', 'region_code', 'city_code']);

    expect(Experience::count())->toBe(0);
});

test('visit date cannot be in the future', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/experiences', experiencePayload(['visited_on' => now()->addDay()->toDateString()]))
        ->assertSessionHasErrors('visited_on');
});

test('index only lists the current users experiences', function () {
    fakePsgc();
    $user = User::factory()->create();
    $other = User::factory()->create();
    makeExperience($user, ['title' => 'Mine']);
    makeExperience($other, ['title' => 'Not mine']);

    $this->actingAs($user)
        ->get('/experiences')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('experiences/index')
            ->has('experiences.data', 1)
            ->where('experiences.data.0.title', 'Mine')
        );
});

test('users can update their own experience', function () {
    $user = User::factory()->create();
    $experience = makeExperience($user);

    $this->actingAs($user)
        ->put("/experiences/{$experience->id}", experiencePayload(['title' => 'Renamed']))
        ->assertRedirect('/experiences');

    expect($experience->fresh()->title)->toBe('Renamed');
});

test('users can delete their own experience', function () {
    $user = User::factory()->create();
    $experience = makeExperience($user);

    $this->actingAs($user)->delete("/experiences/{$experience->id}")->assertRedirect('/experiences');

    $this->assertModelMissing($experience);
});

test('users cannot edit, update or delete someone elses experience', function () {
    $owner = User::factory()->create();
    $intruder = User::factory()->create();
    $experience = makeExperience($owner);

    $this->actingAs($intruder)->get("/experiences/{$experience->id}/edit")->assertForbidden();
    $this->actingAs($intruder)->put("/experiences/{$experience->id}", experiencePayload(['title' => 'Hacked']))->assertForbidden();
    $this->actingAs($intruder)->delete("/experiences/{$experience->id}")->assertForbidden();

    expect($experience->fresh()->title)->toBe('Sunrise at Siargao');
});

test('a place that no longer exists in PSGC is flagged', function () {
    fakePsgc(404);

    $user = User::factory()->create();
    makeExperience($user);

    $this->actingAs($user)
        ->get('/experiences')
        ->assertInertia(fn (Assert $page) => $page->where('experiences.data.0.location_changed', true));
});

test('journey page counts experiences per island group', function () {
    fakePsgc(500); // API down, so regions come from the bundled file
    $user = User::factory()->create();
    makeExperience($user); // Caraga is in Mindanao

    $this->actingAs($user)
        ->get('/journey')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('journey/index')
            ->has('sections', 3)
            ->where('sections.2.key', 'mindanao')
            ->where('sections.2.experiences', 1)
        );
});