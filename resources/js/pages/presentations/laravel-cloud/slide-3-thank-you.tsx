import { Link } from '@inertiajs/react';
import type { SlideProps } from './slides';

export default function Slide3ThankYou(_props: SlideProps) {
    return (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <h2 className="text-5xl font-bold text-white">Thank You!</h2>
            <p className="mt-4 text-xl text-neutral-400">
                Questions? Let&apos;s discuss.
            </p>
            <Link
                href="/"
                className="mt-8 rounded-lg border border-neutral-700 bg-neutral-800 px-6 py-2 text-sm text-white transition-colors hover:bg-neutral-700"
            >
                Back to presentations
            </Link>
        </div>
    );
}
