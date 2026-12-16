<?php

use App\Models\Experience;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

function feedExperience(User $user, array $overrides = []): Experience
{
    return Experience::create(array_merge([
        'user_id' => $user->id,
        'title' => 'Sunrise at Siargao',
        'note' => 'Surfing at Cloud 9.',
        'visited_on' => '2026-01-10',
        'region_code' => '160000000',
        'region_name' => 'Caraga',
        'province_code' => '166700000',
        'province_name' => 'Surigao del Norte',
        'city_code' => '166714000',
        'city_name' => 'General Luna',
    ], $overrides));
}

test('guests cannot see the feed or like', function () {
    $experience = feedExperience(User::factory()->create());

    $this->get('/feed')->assertRedirect(route('login'));
    $this->post("/experiences/{$experience->id}/like")->assertRedirect(route('login'));
});

test('the feed shows experiences from every user', function () {
    $viewer = User::factory()->create();
    feedExperience(User::factory()->create(), ['title' => 'From someone else']);
    feedExperience($viewer, ['title' => 'My own']);

    $this->actingAs($viewer)
        ->get('/feed')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('feed/index')
            ->has('posts.data', 2)
        );
});

test('the feed never exposes author emails', function () {
    $author = User::factory()->create(['email' => 'secret@example.com']);
    feedExperience($author);

    $response = $this->actingAs(User::factory()->create())->get('/feed');

    expect($response->getContent())->not->toContain('secret@example.com');
});

test('a user can like and unlike an experience', function () {
    $user = User::factory()->create();
    $experience = feedExperience(User::factory()->create());

    $this->actingAs($user)->post("/experiences/{$experience->id}/like")->assertRedirect();
    $this->assertDatabaseHas('experience_likes', ['user_id' => $user->id, 'experience_id' => $experience->id]);

    $this->actingAs($user)->post("/experiences/{$experience->id}/like")->assertRedirect();
    $this->assertDatabaseMissing('experience_likes', ['user_id' => $user->id, 'experience_id' => $experience->id]);
});

test('a user can only like an experience once', function () {
    $user = User::factory()->create();
    $experience = feedExperience(User::factory()->create());

    $this->actingAs($user)->post("/experiences/{$experience->id}/like");

    expect($experience->likes()->count())->toBe(1);
});

test('the feed reports like counts and whether the viewer liked it', function () {
    $viewer = User::factory()->create();
    $experience = feedExperience(User::factory()->create());
    $experience->likes()->attach([$viewer->id, User::factory()->create()->id]);

    $this->actingAs($viewer)
        ->get('/feed')
        ->assertInertia(fn (Assert $page) => $page
            ->where('posts.data.0.likes', 2)
            ->where('posts.data.0.liked', true)
        );
});

test('the feed can be filtered by region', function () {
    $viewer = User::factory()->create();
    feedExperience($viewer, ['title' => 'Caraga trip']);
    feedExperience($viewer, ['title' => 'Cebu trip', 'region_code' => '070000000', 'region_name' => 'Central Visayas']);

    $this->actingAs($viewer)
        ->get('/feed?region=070000000')
        ->assertInertia(fn (Assert $page) => $page
            ->has('posts.data', 1)
            ->where('posts.data.0.title', 'Cebu trip')
        );
});