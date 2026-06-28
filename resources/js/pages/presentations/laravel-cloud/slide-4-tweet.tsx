import ExternalLink from '@/components/external-link';
import { useEffect, useRef } from 'react';

declare global {
    interface Window {
        twttr?: {
            widgets?: {
                load: (element?: HTMLElement) => void;
            };
        };
    }
}

const tweetUrl = 'https://x.com/taylorotwell/status/2068467375486255495';
const blogUrl =
    'https://laravel.com/blog/managed-queues-autoscaling-queue-workers-on-laravel-cloud';

export default function Slide4Tweet() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.twttr?.widgets) {
            window.twttr.widgets.load(containerRef.current ?? undefined);
            return;
        }

        const existingScript = document.querySelector(
            'script[src="https://platform.twitter.com/widgets.js"]',
        );

        if (existingScript) {
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://platform.twitter.com/widgets.js';
        script.async = true;
        script.charset = 'utf-8';
        document.body.appendChild(script);
    }, []);

    return (
        <div
            ref={containerRef}
            className="grid h-full grid-cols-2 items-center gap-10 px-16 lg:px-40"
        >
            <div className="text-left">
                <h2 className="text-4xl font-bold text-white">
                    Regarding cold starts
                </h2>
                <div className="flex flex-col gap-4">
                    <ul className="mt-6 list-disc space-y-4 pl-6 text-xl leading-relaxed text-neutral-300">
                        <li>
                            New queue workers can take 10+ seconds to spin up.
                        </li>
                        <li>
                            That delay matters most for low-volume queues that
                            scale to zero.
                        </li>
                        <li>Will probably be fixed very soon</li>
                    </ul>
                    <ExternalLink href={blogUrl}>Laravel Blog</ExternalLink>
                </div>
            </div>

            <div className="flex justify-end">
                <blockquote
                    className="twitter-tweet"
                    data-theme="dark"
                    data-dnt="true"
                    data-conversation="none"
                >
                    <a href={tweetUrl} aria-label="Taylor Otwell tweet" />
                </blockquote>
            </div>
        </div>
    );
}
