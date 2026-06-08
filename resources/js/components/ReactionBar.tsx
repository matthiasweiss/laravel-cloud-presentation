import { useCallback, useEffect, useState } from 'react';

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
    const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
    const [nextId, setNextId] = useState(0);

    const addLocalReaction = useCallback(
        (emoji: string) => {
            const id = nextId;
            const x = Math.random() * 80 + 10;
            setNextId((prev) => prev + 1);
            setFloatingReactions((prev) => [...prev, { id, emoji, x }]);

            setTimeout(() => {
                setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
            }, 2000);

            fetch('/reactions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    presentation: presentationSlug,
                    emoji,
                }),
            }).catch(() => {});
        },
        [nextId, presentationSlug],
    );

    useEffect(() => {
        const channel = `presentation.${presentationSlug}`;

        const handler = (event: { emoji: string }) => {
            const id = nextId;
            const x = Math.random() * 80 + 10;
            setNextId((prev) => prev + 1);
            setFloatingReactions((prev) => [...prev, { id, emoji: event.emoji, x }]);

            setTimeout(() => {
                setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
            }, 2000);
        };

        let echoChannel: ReturnType<typeof window.Echo?.channel>;
        if (window.Echo) {
            echoChannel = window.Echo.channel(channel).listen('.reaction.added', handler);
        }

        return () => {
            if (echoChannel && window.Echo) {
                window.Echo.leaveChannel(channel);
            }
        };
    }, [presentationSlug, nextId]);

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