import type { SlideProps } from './slides';

export default function Slide1Intro(_props: SlideProps) {
    return (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <h1 className="text-6xl font-bold tracking-tight text-white">
                Laravel Cloud
            </h1>
            <p className="mt-4 text-xl text-neutral-400">
                The deployment platform built for Laravel
            </p>
        </div>
    );
}
