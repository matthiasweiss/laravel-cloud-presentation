import { Head } from '@inertiajs/react';
import ReactionBar from '@/components/reaction-bar';

interface ReactionsProps {
    presentation: {
        slug: string;
        label: string;
    };
}

export default function Reactions({ presentation }: ReactionsProps) {
    return (
        <>
            <Head title={`React to ${presentation.label}`} />

            <div className="flex h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 text-white">
                <h1 className="mb-8 text-2xl font-semibold text-neutral-300">
                    React to {presentation.label}
                </h1>
                <div className="w-full max-w-md">
                    <ReactionBar presentationSlug={presentation.slug} />
                </div>
            </div>
        </>
    );
}
