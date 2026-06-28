import GenericSlide from './generic-slide';

export default function WhatIsLaravelCloud() {
    return (
        <GenericSlide title="What is Laravel Cloud?">
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-300">
                <li>First-party managed hosting for Laravel applications</li>
                <li>Deploy directly from GitHub with Laravel-aware defaults</li>
                <li>
                    Managed app runtime, databases, cache, queues, scheduler,
                    logs, and environment variables
                </li>
                <li>Less server management than running your own VPS</li>
            </ul>
        </GenericSlide>
    );
}
