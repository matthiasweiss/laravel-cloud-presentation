export default function Background() {
    return (
        <div className="flex h-full flex-col items-center justify-center px-20 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white">
                Background
            </h1>
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-300">
                <li>
                    Laravel is not part of my day-to-day work
                    <ul className="mt-4 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-300">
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
                <li>Long-time Laravel Forge user</li>
            </ul>
        </div>
    );
}
