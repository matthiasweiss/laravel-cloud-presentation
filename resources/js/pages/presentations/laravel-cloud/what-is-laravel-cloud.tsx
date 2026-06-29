import GenericSlide from './generic-slide';

export default function WhatIsLaravelCloud() {
    return (
        <GenericSlide title="What is Laravel Cloud?">
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-700">
                <li>Laravel’s first-party managed hosting platform</li>
                <li>
                    Built for deploying Laravel apps without managing servers
                </li>
                <li>
                    Includes managed infrastructure and production defaults:
                    compute, databases, cache, queues, scheduler, logs, SSL, and
                    scaling
                </li>
                <li>
                    Laravel team describes it as the{' '}
                    <span className="italic">
                        fastest way to deploy and scale Laravel applications
                    </span>
                </li>
            </ul>
        </GenericSlide>
    );
}
