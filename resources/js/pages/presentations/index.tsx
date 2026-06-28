import { Head, Link } from '@inertiajs/react';

interface Presentation {
    slug: string;
    label: string;
    description: string;
}

interface Props {
    presentations: Presentation[];
}

export default function PresentationsIndex({ presentations }: Props) {
    return (
        <>
            <Head title="Presentations" />
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] p-6 text-white">
                <h1 className="mb-2 text-3xl font-semibold tracking-tight">
                    Presentations
                </h1>
                <p className="mb-10 text-sm text-neutral-400">
                    Select a presentation to begin.
                </p>

                <div className="grid w-full max-w-2xl gap-4">
                    {presentations.map((p) => (
                        <Link
                            key={p.slug}
                            href={`/presentations/${p.slug}`}
                            className="group block rounded-xl border border-neutral-800 bg-neutral-900 p-6 transition-all hover:border-neutral-600 hover:bg-neutral-800"
                        >
                            <h2 className="text-lg font-medium group-hover:text-white">
                                {p.label}
                            </h2>
                            <p className="mt-1 text-sm text-neutral-400">
                                {p.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
