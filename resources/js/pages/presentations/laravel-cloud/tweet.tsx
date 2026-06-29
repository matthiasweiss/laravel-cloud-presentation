import ExternalLink from '@/components/external-link';
import { loadTwitterWidgets } from '@/lib/twitter-widgets';
import { useEffect, useRef } from 'react';

const tweetUrl = 'https://x.com/taylorotwell/status/2068467375486255495';
const blogUrl =
    'https://laravel.com/blog/managed-queues-autoscaling-queue-workers-on-laravel-cloud';

export default function Tweet() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        loadTwitterWidgets(containerRef.current);
    }, []);

    return (
        <div
            ref={containerRef}
            className="grid h-full grid-cols-2 items-center gap-10 px-16 lg:px-40"
        >
            <div className="text-left">
                <h2 className="text-4xl font-bold text-neutral-950">
                    Regarding cold starts
                </h2>
                <ul className="mt-6 list-disc space-y-4 pl-6 text-xl leading-relaxed text-neutral-700">
                    <li>
                        New queue workers can take 10+ seconds to spin up.
                    </li>
                    <li>
                        That delay matters most for low-volume queues that
                        scale to zero.
                    </li>
                    <li>Will probably be fixed very soon</li>
                    <li>
                        Read more on the{' '}
                        <ExternalLink
                            href={blogUrl}
                            className="text-xl text-neutral-700 decoration-neutral-300"
                        >
                            Laravel Blog
                        </ExternalLink>
                    </li>
                </ul>
            </div>

            <div className="flex justify-end">
                <blockquote
                    className="twitter-tweet"
                    data-theme="light"
                    data-dnt="true"
                    data-conversation="none"
                >
                    <a href={tweetUrl} aria-label="Taylor Otwell tweet" />
                </blockquote>
            </div>
        </div>
    );
}
