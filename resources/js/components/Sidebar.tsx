import { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { SlideDefinition } from '@/pages/presentations/laravel-cloud/slides';

interface SidebarProps {
    slides: SlideDefinition[];
    currentSlide: number;
    presentationSlug: string;
    visible: boolean;
    onClose: () => void;
}

export default function Sidebar({ slides, currentSlide, presentationSlug, visible, onClose }: SidebarProps) {
    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'b' || e.key === 'B') {
                    e.preventDefault();
                    onClose();
                }
            }
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <aside
            className={cn(
                'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-neutral-800 bg-neutral-950 transition-transform duration-200',
                visible ? 'translate-x-0' : '-translate-x-full',
            )}
        >
            <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-3">
                <span className="text-sm font-medium text-neutral-400">Slides</span>
                <button
                    onClick={onClose}
                    className="rounded-md p-1 text-neutral-500 transition-colors hover:bg-neutral-800 hover:text-neutral-300"
                >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-2">
                {slides.map((slide) => (
                    <Link
                        key={slide.id}
                        href={`/${presentationSlug}/${slide.id}`}
                        preserveState
                        preserveScroll
                        className={cn(
                            'mb-1 block rounded-lg px-3 py-2 text-sm transition-colors',
                            currentSlide === slide.id
                                ? 'bg-neutral-800 text-white'
                                : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200',
                        )}
                    >
                        <span className="mr-2 text-neutral-600">{slide.id}.</span>
                        {slide.title}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}