import GenericSlide from './generic-slide';

export default function AboutMe() {
    return (
        <GenericSlide title="About me">
            <div className="mt-16 flex w-full max-w-5xl items-center justify-center gap-12">
                <ul className="list-disc space-y-4 text-left text-2xl text-neutral-700">
                    <li>Full Stack Developer from Vienna</li>
                    <li>Laravel fan ever since HTL</li>
                    <li>Sports enthusiast and guitar player</li>
                </ul>

                <img
                    src="/portrait.JPG"
                    alt="Portrait of Matthias"
                    className="max-h-96 shrink-0 grow-0 rounded-xl object-cover"
                />
            </div>
        </GenericSlide>
    );
}
