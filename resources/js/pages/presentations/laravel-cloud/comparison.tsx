import type { SlideProps } from './slides';

export default function Comparison({ step }: SlideProps) {
    const showMaybeSkip = step > 0;

    return (
        <div className="relative grid h-full grid-cols-2 items-start gap-16 px-20 pt-20 text-left">
            <section>
                <h2 className="text-3xl font-bold text-neutral-950">Awesome for</h2>
                <ul className="mt-6 list-disc space-y-4 pl-6 text-2xl text-neutral-700">
                    <li>
                        Default choice for new Laravel projects
                        <ul className="mt-4 list-disc space-y-4 pl-8 text-2xl text-neutral-700">
                            <li>Small teams</li>
                            <li>Solo developers</li>
                            <li>Laravel-first product teams</li>
                        </ul>
                    </li>
                    <li>Dev, staging, and preview environments</li>
                </ul>
            </section>

            {showMaybeSkip && (
                <div className="absolute top-20 bottom-20 left-1/2 w-px bg-neutral-200" />
            )}

            <section className={showMaybeSkip ? 'opacity-100' : 'opacity-0'}>
                <h2 className="text-3xl font-bold text-neutral-950">
                    Maybe skip, if...
                </h2>
                <ul className="mt-6 list-disc space-y-4 pl-6 text-2xl text-neutral-700">
                    <li>You like to manage servers</li>
                    <li>Azure or GCP is your default cloud</li>
                    <li>
                        You need non-Laravel workloads and want one platform for
                        everything
                    </li>
                    <li>You need platform-layer ownership</li>
                </ul>
            </section>
        </div>
    );
}
