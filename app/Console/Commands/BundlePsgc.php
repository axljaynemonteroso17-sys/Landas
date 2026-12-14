<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;

class BundlePsgc extends Command
{
    protected $signature = 'psgc:bundle';
    protected $description = 'Download PSGC regions, provinces and cities into database/psgc for offline use';

    private string $base = 'https://psgc.gitlab.io/api';

    public function handle(): int
    {
        File::ensureDirectoryExists(database_path('psgc'));

        $regions = $this->fetch('regions');
        $this->save('regions', $regions);

        foreach ($regions as $region) {
            $rc = $region['code'];
            $this->info("Region {$region['name']}");

            $this->save("regions/{$rc}/provinces", $provinces = $this->fetch("regions/{$rc}/provinces"));
            $this->save("regions/{$rc}/cities-municipalities", $this->fetch("regions/{$rc}/cities-municipalities"));

            foreach ($provinces as $province) {
                $pc = $province['code'];
                $this->save("provinces/{$pc}/cities-municipalities", $this->fetch("provinces/{$pc}/cities-municipalities"));
            }
        }

        $this->info('Done. Files are in database/psgc');
        return self::SUCCESS;
    }

    private function fetch(string $path): array
    {
        return Http::timeout(30)->retry(3, 500)->acceptJson()
            ->get("{$this->base}/{$path}/")->throw()->json() ?? [];
    }

    private function save(string $path, array $data): void
    {
        $file = database_path('psgc/' . str_replace('/', '_', $path) . '.json');
        File::put($file, json_encode($data, JSON_UNESCAPED_UNICODE));
    }
}