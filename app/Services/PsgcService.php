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

    public function regions(): array { return $this->get('regions'); }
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