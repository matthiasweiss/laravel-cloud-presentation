import GenericSlide from './generic-slide';

export default function StartSmall() {
    return (
        <GenericSlide title="Should I try it?">
            <ul className="mt-10 max-w-5xl list-disc space-y-5 pl-8 text-left text-2xl text-neutral-700">
                <li>Keep production where it is</li>
                <li>Try it for a dev/staging or preview environments</li>
                <li>Compare the workflow against Forge before committing</li>
                <li>Move production only if it fits</li>
            </ul>
        </GenericSlide>
    );
}
