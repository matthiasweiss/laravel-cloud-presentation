const features = [
    {
        label: 'Multi-region support',
        className: 'top-[13%] left-[8%] text-4xl text-neutral-800',
    },
    {
        label: 'Cloud CLI',
        className: 'top-[12%] right-[12%] text-5xl text-neutral-950',
    },
    {
        label: 'Deploy hooks',
        className: 'top-[27%] left-[24%] text-3xl text-neutral-600',
    },
    {
        label: 'Inertia SSR',
        className: 'top-[27%] right-[28%] text-4xl text-neutral-800',
    },
    {
        label: 'Autoscaling',
        className: 'top-[42%] left-[9%] text-5xl text-neutral-950',
    },
    {
        label: 'Scale to zero',
        className: 'top-[44%] left-[45%] text-4xl text-neutral-800',
    },
    {
        label: 'Scheduler',
        className: 'top-[43%] right-[10%] text-3xl text-neutral-600',
    },
    {
        label: 'Octane',
        className: 'top-[59%] left-[23%] text-4xl text-neutral-800',
    },
    {
        label: 'Edge network',
        className: 'top-[58%] right-[18%] text-5xl text-neutral-950',
    },
    {
        label: 'DDoS protection',
        className: 'bottom-[20%] left-[8%] text-3xl text-neutral-600',
    },
    {
        label: 'Object storage',
        className: 'bottom-[18%] left-[40%] text-4xl text-neutral-800',
    },
    {
        label: 'Team roles',
        className: 'right-[21%] bottom-[17%] text-3xl text-neutral-600',
    },
    {
        label: 'Cloud API',
        className: 'right-[10%] bottom-[8%] text-4xl text-neutral-800',
    },
];

export default function FeatureShowcase() {
    return (
        <div className="relative h-full overflow-hidden px-20 py-16">
            {features.map((feature) => (
                <span
                    key={feature.label}
                    className={`absolute font-semibold whitespace-nowrap ${feature.className}`}
                >
                    {feature.label}
                </span>
            ))}
        </div>
    );
}
