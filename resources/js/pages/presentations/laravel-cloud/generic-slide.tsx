import type { ReactNode } from 'react';

interface GenericSlideProps {
    title: ReactNode;
    children?: ReactNode;
}

export default function GenericSlide({ title, children }: GenericSlideProps) {
    return (
        <div className="flex h-full flex-col items-center px-20 pt-16 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-neutral-950">
                {title}
            </h1>
            {children}
        </div>
    );
}
