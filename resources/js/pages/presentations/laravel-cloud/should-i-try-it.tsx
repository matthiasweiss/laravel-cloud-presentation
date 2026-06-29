import type { SlideProps } from './slides';

export default function ShouldITryIt({ step }: SlideProps) {
    const showAnswer = step > 0;

    return (
        <div className="flex h-full flex-col items-center justify-center px-20 text-center">
            <h1
                className={`text-6xl font-bold tracking-tight transition-colors ${
                    showAnswer ? 'text-neutral-400' : 'text-neutral-950'
                }`}
            >
                Should you give it a go?
            </h1>
            <p
                className={`mt-8 text-6xl font-bold tracking-tight text-neutral-950 transition-opacity ${
                    showAnswer ? 'opacity-100' : 'opacity-0'
                }`}
            >
                I think so!
            </p>
        </div>
    );
}
