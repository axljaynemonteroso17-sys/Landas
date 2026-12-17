<?php

namespace Database\Seeders;

use App\Models\Experience;
use App\Models\User;
use Illuminate\Database\Seeder;

class ExperienceSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'test@example.com')->first()
            ?? User::factory()->create(['email' => 'test@example.com']);

        $experiences = [
            // Luzon
            ['Laoag sunset by the dunes', 'Sandboarding at the Paoay dunes, then bagnet for dinner.', '2025-02-14',
                '010000000', 'Ilocos Region', '012800000', 'Ilocos Norte', '012805000', 'City of Laoag'],
            ['Mayon at golden hour', 'Watched the perfect cone from Legazpi and ate Bicol express.', '2025-06-20',
                '050000000', 'Bicol Region', '050500000', 'Albay', '050506000', 'City of Legazpi'],
            ['Underground River day', 'Paddled into the cave in Puerto Princesa.', '2025-11-08',
                '170000000', 'MIMAROPA Region', '175300000', 'Palawan', '175316000', 'Puerto Princesa City'],
            // Visayas
            ['Cebu food crawl', 'Lechon, puso and dried mangoes around Colon.', '2025-04-03',
                '070000000', 'Central Visayas', '072200000', 'Cebu', '072217000', 'City of Cebu'],
            ['Iloilo heritage walk', 'Molo church and a bowl of La Paz batchoy.', '2026-03-12',
                '060000000', 'Western Visayas', '063000000', 'Iloilo', '063022000', 'City of Iloilo'],
            // Mindanao
            ['Davao durian season', 'Finally tried durian at the fruit stands.', '2025-08-17',
                '110000000', 'Davao Region', '112400000', 'Davao del Sur', '112402000', 'City of Davao'],
            ['Sunrise at Siargao', 'Surfing lessons at Cloud 9.', '2026-01-10',
                '160000000', 'Caraga', '166700000', 'Surigao del Norte', '166714000', 'General Luna'],
        ];

        foreach ($experiences as [$title, $note, $date, $rc, $rn, $pc, $pn, $cc, $cn]) {
            Experience::firstOrCreate(
                ['user_id' => $user->id, 'title' => $title],
                [
                    'note' => $note,
                    'visited_on' => $date,
                    'region_code' => $rc, 'region_name' => $rn,
                    'province_code' => $pc, 'province_name' => $pn,
                    'city_code' => $cc, 'city_name' => $cn,
                ]
            );
        }
    }
}