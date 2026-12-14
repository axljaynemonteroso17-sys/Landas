<?php

use App\Models\Memory;
use App\Models\User;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

function memoryPayload(array $overrides = []): array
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

function makeMemory(User $user, array $overrides = []): Memory
{
    return Memory::create(memoryPayload($overrides) + ['user_id' => $user->id]);
}

// Never hit the real PSGC API in tests.
function fakePsgc(int $status = 200): void
{
    Http::fake(['psgc.gitlab.io/*' => Http::response($status === 200 ? ['code' => 'x'] : '', $status)]);
}

test('guests are redirected to login', function () {
    $this->get('/memories')->assertRedirect(route('login'));
    $this->post('/memories', memoryPayload())->assertRedirect(route('login'));
});

test('users can create a memory', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/memories', memoryPayload())
        ->assertRedirect('/memories');

    $this->assertDatabaseHas('memories', [
        'user_id' => $user->id,
        'title' => 'Sunrise at Siargao',
        'city_code' => '166714000',
    ]);
});

test('title, region and city are required', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/memories', memoryPayload(['title' => '', 'region_code' => '', 'city_code' => '']))
        ->assertSessionHasErrors(['title', 'region_code', 'city_code']);

    expect(Memory::count())->toBe(0);
});

test('visit date cannot be in the future', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/memories', memoryPayload(['visited_on' => now()->addDay()->toDateString()]))
        ->assertSessionHasErrors('visited_on');
});

test('index only lists the current users memories', function () {
    fakePsgc();
    $user = User::factory()->create();
    $other = User::factory()->create();
    makeMemory($user, ['title' => 'Mine']);
    makeMemory($other, ['title' => 'Not mine']);

    $this->actingAs($user)
        ->get('/memories')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('memories/index')
            ->has('memories.data', 1)
            ->where('memories.data.0.title', 'Mine')
        );
});

test('users can update their own memory', function () {
    $user = User::factory()->create();
    $memory = makeMemory($user);

    $this->actingAs($user)
        ->put("/memories/{$memory->id}", memoryPayload(['title' => 'Renamed']))
        ->assertRedirect('/memories');

    expect($memory->fresh()->title)->toBe('Renamed');
});

test('users can delete their own memory', function () {
    $user = User::factory()->create();
    $memory = makeMemory($user);

    $this->actingAs($user)->delete("/memories/{$memory->id}")->assertRedirect('/memories');

    $this->assertModelMissing($memory);
});

test('users cannot edit, update or delete someone elses memory', function () {
    $owner = User::factory()->create();
    $intruder = User::factory()->create();
    $memory = makeMemory($owner);

    $this->actingAs($intruder)->get("/memories/{$memory->id}/edit")->assertForbidden();
    $this->actingAs($intruder)->put("/memories/{$memory->id}", memoryPayload(['title' => 'Hacked']))->assertForbidden();
    $this->actingAs($intruder)->delete("/memories/{$memory->id}")->assertForbidden();

    expect($memory->fresh()->title)->toBe('Sunrise at Siargao');
});

test('a place that no longer exists in PSGC is flagged', function () {
    fakePsgc(404);

    $user = User::factory()->create();
    makeMemory($user);

    $this->actingAs($user)
        ->get('/memories')
        ->assertInertia(fn (Assert $page) => $page->where('memories.data.0.location_changed', true));
});

test('journey page counts memories per island group', function () {
    fakePsgc(500); // API down, so regions come from the bundled file
    $user = User::factory()->create();
    makeMemory($user); // Caraga is in Mindanao

    $this->actingAs($user)
        ->get('/journey')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('journey/index')
            ->has('sections', 3)
            ->where('sections.2.key', 'mindanao')
            ->where('sections.2.memories', 1)
        );
});