import GenericSlide from './generic-slide';

export default function Background() {
    return (
        <GenericSlide title="Background">
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-700">
                <li>
                    Laravel is not part of my day-to-day work
                    <ul className="mt-4 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-700">
                        <li>
                            But I work on many different projects, for many
                            different customers
                        </li>
                        <li>
                            Deployed anywhere from Windows servers to Kubernetes
                            clusters
                        </li>
                        <li>
                            AWS certified, but appreciate not spending half my
                            day in there
                        </li>
                    </ul>
                </li>
                <li>Happy Laravel Forge customer</li>
            </ul>
        </GenericSlide>
    );
}
