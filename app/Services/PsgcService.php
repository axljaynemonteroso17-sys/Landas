<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PsgcService
{
    private string $base = 'https://psgc.gitlab.io/api';
    private int $ttl = 60 * 60 * 24; // 24h: PSGC is revised about quarterly

    public function get(string $path): array
    {
        $key = 'psgc:' . md5($path);

        if (Cache::has($key)) {
            return Cache::get($key);
        }

        try {
            $data = Http::timeout(8)->retry(2, 300)->acceptJson()
                ->get("{$this->base}/{$path}/")->throw()->json();

            Cache::put($key, $data, $this->ttl);
            Cache::forever($key . ':stale', $data);
            return $data;
        } catch (\Throwable $e) {
            Log::warning("PSGC failed [{$path}]: " . $e->getMessage());
        }

        if (Cache::has($key . ':stale')) {
            return Cache::get($key . ':stale');
        }

        $file = database_path('psgc/' . str_replace('/', '_', $path) . '.json');
        return File::exists($file) ? json_decode(File::get($file), true) : [];
    }

    public function regions(): array
{
    // Region number order: I, II, III, IV-A, IV-B, V ... XII, XIII (Caraga), then NCR, CAR, BARMM
    $order = [
        '010000000', // Region I
        '020000000', // Region II
        '030000000', // Region III
        '040000000', // Region IV-A
        '170000000', // Region IV-B (MIMAROPA)
        '050000000', // Region V
        '060000000', // Region VI
        '070000000', // Region VII
        '080000000', // Region VIII
        '090000000', // Region IX
        '100000000', // Region X
        '110000000', // Region XI
        '120000000', // Region XII
        '160000000', // Region XIII (Caraga)
        '130000000', // NCR
        '140000000', // CAR
        '150000000', // BARMM
    ];

    $regions = $this->get('regions');

    usort($regions, function ($a, $b) use ($order) {
        $pa = array_search($a['code'], $order, true);
        $pb = array_search($b['code'], $order, true);

        // Unknown codes (for example a newly created region) go last, by code
        return [$pa === false ? 999 : $pa, $a['code']]
            <=> [$pb === false ? 999 : $pb, $b['code']];
    });

    return $regions;
}
    public function provinces(string $region): array { return $this->get("regions/{$region}/provinces"); }
    public function citiesByRegion(string $region): array { return $this->get("regions/{$region}/cities-municipalities"); }
    public function cities(string $province): array { return $this->get("provinces/{$province}/cities-municipalities"); }
    public function barangays(string $city): array { return $this->get("cities-municipalities/{$city}/barangays"); }

    /** Step 5: does a saved code still exist in PSGC? */
    public function exists(string $level, string $code): bool
    {
        $key = "psgc:exists:{$level}:{$code}";

        // Both answers are cached: "yes" for a day, "no" for an hour, so a
        // retired place doesn't trigger a live API call on every page load.
        $cached = Cache::get($key);
        if ($cached !== null) {
            return $cached;
        }

        try {
            $res = Http::timeout(5)->get("{$this->base}/{$level}/{$code}/");

            if ($res->status() === 404) {
                Cache::put($key, false, 60 * 60);
                return false;
            }
            if ($res->successful()) {
                Cache::put($key, true, $this->ttl);
                return true;
            }
        } catch (\Throwable $e) {
            Log::warning("PSGC exists check failed: " . $e->getMessage());
        }

        return true; // API down: don't wrongly flag the record
    }
}