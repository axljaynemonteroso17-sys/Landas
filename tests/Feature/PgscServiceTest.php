<?php

use App\Services\PsgcService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

beforeEach(fn () => Cache::flush());

test('a missing place is reported as gone and the answer is cached', function () {
    Http::fake(['psgc.gitlab.io/*' => Http::response([], 404)]);

    $psgc = app(PsgcService::class);

    expect($psgc->exists('cities-municipalities', '000000000'))->toBeFalse();
    expect($psgc->exists('cities-municipalities', '000000000'))->toBeFalse();

    Http::assertSentCount(1); // second call came from cache
});

test('an existing place is cached as present', function () {
    Http::fake(['psgc.gitlab.io/*' => Http::response(['code' => '166714000'], 200)]);

    $psgc = app(PsgcService::class);

    expect($psgc->exists('cities-municipalities', '166714000'))->toBeTrue();
    expect($psgc->exists('cities-municipalities', '166714000'))->toBeTrue();

    Http::assertSentCount(1);
});

test('exists does not flag a place when the API is down', function () {
    Http::fake(['psgc.gitlab.io/*' => Http::response('', 500)]);

    expect(app(PsgcService::class)->exists('cities-municipalities', '166714000'))->toBeTrue();
});

test('regions fall back to the bundled file when the API fails', function () {
    Http::fake(['psgc.gitlab.io/*' => Http::response('', 500)]);

    $regions = app(PsgcService::class)->regions();

    expect($regions)->not->toBeEmpty()
        ->and($regions[0])->toHaveKeys(['code', 'name', 'islandGroupCode']);
});