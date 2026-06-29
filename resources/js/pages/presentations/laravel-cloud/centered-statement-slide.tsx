import type { ReactNode } from 'react';

interface CenteredStatementSlideProps {
    children: ReactNode;
}

export default function CenteredStatementSlide({
    children,
}: CenteredStatementSlideProps) {
    return (
        <div className="flex h-full items-center justify-center px-20 text-center">
            <h1 className="text-6xl font-bold tracking-tight text-neutral-950">
                {children}
            </h1>
        </div>
    );
}
