export default function HeadsUp() {
    return (
        <div className="flex h-full flex-col items-center justify-center px-20 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white">
                Heads up
            </h1>
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-300">
                <li>
                    My subjective experience trying Laravel Cloud, your
                    experience may vary
                </li>
                <li>
                    It is not
                    <ul className="mt-3 list-disc space-y-2 pl-8 text-xl text-neutral-400">
                        <li>Sponsored by Laravel (unfortunately)</li>
                        <li>Covering everything you can do</li>
                    </ul>
                </li>
            </ul>
        </div>
    );
}
