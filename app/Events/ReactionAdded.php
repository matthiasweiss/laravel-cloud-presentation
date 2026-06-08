<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ReactionAdded implements ShouldBroadcastNow
{
    use Dispatchable;
    use InteractsWithSockets;
    use SerializesModels;

    public function __construct(
        public string $presentation,
        public string $emoji,
    ) {}

    public function broadcastOn(): array
    {
        return [
            new Channel('presentation.' . $this->presentation),
        ];
    }

    public function broadcastWith(): array
    {
        return [
            'emoji' => $this->emoji,
        ];
    }

    public function broadcastAs(): string
    {
        return 'reaction.added';
    }
}