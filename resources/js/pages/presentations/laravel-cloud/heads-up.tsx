import GenericSlide from './generic-slide';

export default function HeadsUp() {
    return (
        <GenericSlide title="Heads up">
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-300">
                <li>No scientific review</li>
                <li>My subjective experience, results may vary</li>
                <li>
                    <strong className="font-black">Not</strong> sponsored by
                    Laravel{' '}
                </li>
            </ul>
        </GenericSlide>
    );
}
