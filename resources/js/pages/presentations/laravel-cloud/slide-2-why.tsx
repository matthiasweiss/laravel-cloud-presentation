import type { SlideProps } from './slides';
import { cn } from '@/lib/utils';

const items = [
    {
        title: 'Zero-Config Deployments',
        description: 'Push your code and let Cloud handle the rest.',
    },
    {
        title: 'Native Laravel Integration',
        description:
            'Built by the same team that builds Laravel — first-class support for every feature.',
    },
    {
        title: 'Serverless Scale',
        description:
            'Automatically scales with your traffic. Pay only for what you use.',
    },
];

export default function Slide2Why({ step }: SlideProps) {
    return (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <h2 className="text-4xl font-bold text-white">
                Why Laravel Cloud?
            </h2>
            <div className="mt-10 grid max-w-2xl gap-6 text-left">
                {items.map((item, i) => (
                    <div
                        key={item.title}
                        className={cn(
                            'rounded-xl border border-neutral-800 bg-neutral-900 p-6 transition-opacity duration-300',
                            step > i ? 'opacity-100' : 'opacity-0',
                        )}
                    >
                        <h3 className="text-lg font-semibold text-white">
                            {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-neutral-400">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
