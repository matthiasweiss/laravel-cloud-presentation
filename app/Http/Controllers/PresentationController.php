<?php

namespace App\Http\Controllers;

use App\Enums\Presentation;
use Inertia\Inertia;

class PresentationController extends Controller
{
    public function index()
    {
        $presentations = collect(Presentation::cases())->map(fn (Presentation $p) => [
            'slug' => $p->value,
            'label' => $p->label(),
            'description' => $p->description(),
        ]);

        return Inertia::render('presentations/index', [
            'presentations' => $presentations,
        ]);
    }

    public function show(Presentation $presentation)
    {
        return redirect()->route('presentations.slide', [
            'presentation' => $presentation->value,
            'slide' => 1,
        ]);
    }

    public function reactions(Presentation $presentation)
    {
        return Inertia::render('presentations/laravel-cloud/reactions', [
            'presentation' => [
                'slug' => $presentation->value,
                'label' => $presentation->label(),
            ],
        ]);
    }

    public function slide(Presentation $presentation, int $slide)
    {
        $reactionsPath = route('presentations.reactions', [
            'presentation' => $presentation->value,
        ], false);

        return Inertia::render($presentation->component(), [
            'presentation' => [
                'slug' => $presentation->value,
                'label' => $presentation->label(),
                'description' => $presentation->description(),
            ],
            'slide' => $slide,
            'page' => (int) request()->query('page', 1),
            'reactionsUrl' => rtrim(config('app.host'), '/').$reactionsPath,
        ]);
    }
}
