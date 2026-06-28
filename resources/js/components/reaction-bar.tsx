import { useCallback, useEffect, useRef, useState } from 'react';

const REACTIONS = [
    { emoji: '👍', label: 'Like' },
    { emoji: '❤️', label: 'Love' },
    { emoji: '😮', label: 'Wow' },
    { emoji: '👏', label: 'Applause' },
    { emoji: '🔥', label: 'Fire' },
] as const;

interface FloatingReaction {
    id: number;
    emoji: string;
    x: number;
}

interface ReactionBarProps {
    presentationSlug: string;
}

export default function ReactionBar({ presentationSlug }: ReactionBarProps) {
    const [floatingReactions, setFloatingReactions] = useState<
        FloatingReaction[]
    >([]);
    const nextIdRef = useRef(0);

    const addFloatingReaction = useCallback((emoji: string) => {
        const id = nextIdRef.current++;
        const x = Math.random() * 80 + 10;

        setFloatingReactions((prev) => [...prev, { id, emoji, x }]);

        setTimeout(() => {
            setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
        }, 2000);
    }, []);

    const addLocalReaction = useCallback(
        (emoji: string) => {
            addFloatingReaction(emoji);

            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'X-CSRF-TOKEN':
                    document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute('content') ?? '',
            };

            const socketId = window.Echo?.socketId();
            if (socketId) {
                headers['X-Socket-ID'] = socketId;
            }

            fetch('/reactions', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    presentation: presentationSlug,
                    emoji,
                }),
            }).catch(() => {});
        },
        [presentationSlug, addFloatingReaction],
    );

    useEffect(() => {
        const channelName = `presentation.${presentationSlug}`;

        const handler = (event: { emoji: string }) => {
            addFloatingReaction(event.emoji);
        };

        if (!window.Echo) {
            return;
        }

        window.Echo.channel(channelName).listen('.reaction.added', handler);

        return () => {
            if (window.Echo) {
                window.Echo.leaveChannel(channelName);
            }
        };
    }, [presentationSlug, addFloatingReaction]);

    return (
        <div className="relative">
            <div className="flex items-center justify-center gap-2 rounded-t-xl border border-neutral-800 border-b-neutral-900 bg-neutral-900 px-4 py-3">
                {REACTIONS.map(({ emoji, label }) => (
                    <button
                        key={label}
                        onClick={() => addLocalReaction(emoji)}
                        className="rounded-lg p-2 text-2xl transition-transform hover:scale-125 active:scale-95"
                        aria-label={label}
                        title={label}
                    >
                        {emoji}
                    </button>
                ))}
            </div>

            <div className="pointer-events-none fixed inset-x-0 bottom-0 h-40 overflow-hidden">
                {floatingReactions.map((reaction) => (
                    <span
                        key={reaction.id}
                        className="absolute animate-float-up text-4xl"
                        style={{
                            left: `${reaction.x}%`,
                            bottom: '10px',
                        }}
                    >
                        {reaction.emoji}
                    </span>
                ))}
            </div>
        </div>
    );
}
