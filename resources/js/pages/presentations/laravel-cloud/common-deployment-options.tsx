import GenericSlide from './generic-slide';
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
        cheap: '🟡',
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
    const highlightSmallTeamPriorities = step > 0;
    const isScaleToZeroStep = step > 1;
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

    const priorityHeaderClass = highlightSmallTeamPriorities
        ? 'bg-neutral-200'
        : '';
    const priorityCellClass = highlightSmallTeamPriorities
        ? 'bg-neutral-100'
        : '';
    const priorityCloudCellClass = highlightSmallTeamPriorities
        ? 'bg-emerald-100'
        : '';

    return (
        <GenericSlide title="Common deployment options">
            <div className="mt-10 w-full max-w-7xl overflow-hidden rounded-xl border border-neutral-200 text-left text-xl text-neutral-700">
                <div className="grid grid-cols-6 bg-neutral-100 text-neutral-950">
                    <div className="col-span-2 px-6 py-4 font-semibold">
                        Platform
                    </div>
                    <div
                        className={`py-4 text-center font-semibold ${priorityHeaderClass}`}
                    >
                        Cheap
                    </div>
                    <div
                        className={`py-4 text-center font-semibold ${priorityHeaderClass}`}
                    >
                        Simple
                    </div>
                    <div className="py-4 text-center font-semibold">
                        Scalable
                    </div>
                    <div className="py-4 text-center font-semibold">
                        "Laravel Native"
                    </div>
                </div>

                <div className="divide-y divide-neutral-200">
                    {options.map((option) => {
                        const shouldHighlight =
                            option.platform === 'Laravel Cloud + scale to zero';

                        return (
                            <div
                                key={option.platform}
                                className={
                                    shouldHighlight
                                        ? 'grid grid-cols-6 bg-emerald-50 outline outline-1 outline-emerald-300/60'
                                        : 'grid grid-cols-6 bg-white'
                                }
                            >
                                <div className="col-span-2 px-6 py-5 font-medium text-neutral-950">
                                    {option.platform}
                                </div>
                                <div
                                    className={`px-6 py-5 text-center ${
                                        shouldHighlight
                                            ? priorityCloudCellClass
                                            : priorityCellClass
                                    }`}
                                >
                                    {option.cheap}
                                </div>
                                <div
                                    className={`px-6 py-5 text-center ${
                                        shouldHighlight
                                            ? priorityCloudCellClass
                                            : priorityCellClass
                                    }`}
                                >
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
            {highlightSmallTeamPriorities && !isScaleToZeroStep && (
                <p className="mt-6 max-w-5xl text-center text-xl text-neutral-700">
                    For smaller teams and solo developers, cheap and simple are
                    often the most important trade-offs.
                </p>
            )}
        </GenericSlide>
    );
}
