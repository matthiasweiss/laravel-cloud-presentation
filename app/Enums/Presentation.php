<?php

namespace App\Enums;

enum Presentation: string
{
    case LARAVEL_CLOUD = 'laravel-cloud';

    public function label(): string
    {
        return match ($this) {
            self::LARAVEL_CLOUD => 'Laravel Cloud',
        };
    }

    public function description(): string
    {
        return match ($this) {
            self::LARAVEL_CLOUD => 'An overview of Laravel Cloud — the deployment platform built for Laravel.',
        };
    }

    public function component(): string
    {
        return match ($this) {
            self::LARAVEL_CLOUD => 'presentations/laravel-cloud/laravel-cloud',
        };
    }

    public static function all(): array
    {
        return self::cases();
    }
}
