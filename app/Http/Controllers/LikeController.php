<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class LikeController extends Controller
{
    public function toggle(Request $request, Experience $experience): RedirectResponse
    {
        $experience->likes()->toggle($request->user()->id);

        return back();
    }
}