import type { SlideProps } from './slides';

const baseOptions = [
    {
        platform: 'VPS',
        cheap: '✅',
        simple: '❌',
        scalable: '🟡',
        laravelNative: '❌',
    },
    {
        platform: 'VPS + Laravel Forge',
        cheap: '✅',
        simple: '🟡',
        scalable: '🟡',
        laravelNative: '✅',
    },
    {
        platform: 'Railway / Render',
        cheap: '✅',
        simple: '✅',
        scalable: '🟡',
        laravelNative: '❌',
    },
    {
        platform: 'AWS / Azure / GCP',
        cheap: '🟡',
        simple: '❌',
        scalable: '✅',
        laravelNative: '❌',
    },
    {
        platform: 'Kubernetes',
        cheap: '🟡',
        simple: '❌',
        scalable: '✅',
        laravelNative: '❌',
    },
    {
        platform: 'Laravel Cloud',
        cheap: '🟡',
        simple: '✅',
        scalable: '✅',
        laravelNative: '✅',
    },
];

export default function CommonDeploymentOptions({ step }: SlideProps) {
    const isScaleToZeroStep = step > 0;
    const options = [
        ...baseOptions,
        ...(isScaleToZeroStep
            ? [
                  {
                      platform: 'Laravel Cloud + scale to zero',
                      cheap: '✅',
                      simple: '✅',
                      scalable: '✅',
                      laravelNative: '✅',
                  },
              ]
            : []),
    ];

    return (
        <div className="flex h-full flex-col items-center px-20 pt-30 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white">
                Common deployment options
            </h1>

            <div className="mt-10 w-full max-w-7xl overflow-hidden rounded-xl border border-neutral-800 text-left text-xl text-neutral-300">
                <div className="grid grid-cols-6 bg-neutral-900 text-white">
                    <div className="col-span-2 px-6 py-4 font-semibold">
                        Platform
                    </div>
                    <div className="px-6 py-4 text-center font-semibold">
                        Cheap
                    </div>
                    <div className="px-6 py-4 text-center font-semibold">
                        Simple
                    </div>
                    <div className="px-6 py-4 text-center font-semibold">
                        Scalable
                    </div>
                    <div className="px-6 py-4 text-center font-semibold">
                        "Laravel Native"
                    </div>
                </div>

                <div className="divide-y divide-neutral-800">
                    {options.map((option) => {
                        const shouldHighlight =
                            option.platform === 'Laravel Cloud + scale to zero';

                        return (
                            <div
                                key={option.platform}
                                className={
                                    shouldHighlight
                                        ? 'grid grid-cols-6 bg-emerald-950/30 outline outline-1 outline-emerald-500/40'
                                        : 'grid grid-cols-6 bg-neutral-950'
                                }
                            >
                                <div className="col-span-2 px-6 py-5 font-medium text-white">
                                    {option.platform}
                                </div>
                                <div className="px-6 py-5 text-center">
                                    {option.cheap}
                                </div>
                                <div className="px-6 py-5 text-center">
                                    {option.simple}
                                </div>
                                <div className="px-6 py-5 text-center">
                                    {option.scalable}
                                </div>
                                <div className="px-6 py-5 text-center">
                                    {option.laravelNative}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
