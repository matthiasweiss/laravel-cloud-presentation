export default function AboutMe() {
    return (
        <div className="grid h-full grid-cols-2 items-center gap-12 px-20 lg:px-48">
            <div>
                <h1 className="text-5xl font-bold tracking-tight text-white">
                    About me
                </h1>
                <ul className="mt-10 list-disc space-y-4 pl-6 text-left text-2xl text-neutral-300">
                    <li>Matthias</li>
                    <li>Full Stack Developer</li>
                    <li>Based in Vienna</li>
                </ul>
            </div>

            <div className="flex aspect-square items-center justify-center rounded-3xl border border-dashed border-neutral-700 bg-neutral-900 text-neutral-500">
                Placeholder image
            </div>
        </div>
    );
}
