<?php

namespace App\Http\Controllers;

use App\Events\ReactionAdded;

class ReactionController extends Controller
{
    public function store()
    {
        $validated = request()->validate([
            'presentation' => 'required|string',
            'emoji' => 'required|string|max:10',
        ]);

        broadcast(new ReactionAdded(
            presentation: $validated['presentation'],
            emoji: $validated['emoji'],
        ))->toOthers();

        return response()->json(['ok' => true]);
    }
}
