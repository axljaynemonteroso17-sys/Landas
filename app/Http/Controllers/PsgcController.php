<?php

namespace App\Http\Controllers;

use App\Services\PsgcService;

class PsgcController extends Controller
{
    public function __construct(private PsgcService $psgc) {}

    public function regions()                       { return response()->json($this->psgc->regions()); }
    public function provinces(string $region)       { return response()->json($this->psgc->provinces($region)); }
    public function citiesByRegion(string $region)  { return response()->json($this->psgc->citiesByRegion($region)); }
    public function cities(string $province)        { return response()->json($this->psgc->cities($province)); }
    public function barangays(string $city)         { return response()->json($this->psgc->barangays($city)); }
}