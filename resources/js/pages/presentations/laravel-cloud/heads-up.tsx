export default function HeadsUp() {
    return (
        <div className="flex h-full flex-col items-center px-20 pt-30 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white">
                Heads up
            </h1>
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-300">
                <li>No scientific review</li>
                <li>My subjective experience, results may vary</li>
                <li>
                    <strong>Not</strong> sponsored by Laravel{' '}
                </li>
            </ul>
        </div>
    );
}
