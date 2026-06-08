import { Head, router } from '@inertiajs/react';
import { useCallback, useEffect, useState } from 'react';
import ReactionBar from '@/components/ReactionBar';
import Sidebar from '@/components/Sidebar';
import { cn } from '@/lib/utils';
import { slides } from './slides';

interface PresentationProps {
    presentation: {
        slug: string;
        label: string;
        description: string;
    };
    slide: number;
}

export default function LaravelCloud({ presentation, slide }: PresentationProps) {
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const currentSlideIndex = slide - 1;
    const SlideComponent = slides[currentSlideIndex]?.component;

    const toggleSidebar = useCallback(() => {
        setSidebarVisible((v) => !v);
    }, []);

    const goToSlide = useCallback(
        (slideNumber: number) => {
            if (slideNumber < 1 || slideNumber > slides.length) {
                return;
            }

            router.visit(`/${presentation.slug}/${slideNumber}`, {
                preserveState: true,
                preserveScroll: true,
            });
        },
        [presentation.slug],
    );

    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'b' || e.key === 'B') {
                    e.preventDefault();
                    toggleSidebar();
                }

                return;
            }

            if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
                e.preventDefault();

                if (slide < slides.length) {
                    goToSlide(slide + 1);
                }
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();

                if (slide > 1) {
                    goToSlide(slide - 1);
                }
            } else if (e.key === 'Escape') {
                router.visit('/');
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [slide, goToSlide, toggleSidebar]);

    if (!SlideComponent) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#0a0a0a] text-white">
                <p>Slide not found</p>
            </div>
        );
    }

    return (
        <>
            <Head title={`${presentation.label} — Slide ${slide}`} />

            <div className="flex h-screen flex-col bg-[#0a0a0a] text-white">
                <Sidebar
                    slides={slides}
                    currentSlide={slide}
                    presentationSlug={presentation.slug}
                    visible={sidebarVisible}
                    onClose={toggleSidebar}
                />

                <div className={cn('flex flex-1 flex-col transition-all duration-200', sidebarVisible && 'ml-64')}>
                    <main className="flex flex-1 items-center justify-center p-8">
                        <div className="h-full w-full max-w-5xl">
                            <SlideComponent />
                        </div>
                    </main>

                    <footer className="flex items-center justify-between border-t border-neutral-800 px-4 py-2">
                        <div className="flex items-center gap-2 text-xs text-neutral-500">
                            <button
                                onClick={() => goToSlide(slide - 1)}
                                disabled={slide <= 1}
                                className="rounded-md border border-neutral-700 px-3 py-1 transition-colors hover:border-neutral-500 hover:text-neutral-300 disabled:opacity-30 disabled:hover:border-neutral-700 disabled:hover:text-neutral-500"
                            >
                                Prev
                            </button>
                            <span>
                                {slide} / {slides.length}
                            </span>
                            <button
                                onClick={() => goToSlide(slide + 1)}
                                disabled={slide >= slides.length}
                                className="rounded-md border border-neutral-700 px-3 py-1 transition-colors hover:border-neutral-500 hover:text-neutral-300 disabled:opacity-30 disabled:hover:border-neutral-700 disabled:hover:text-neutral-500"
                            >
                                Next
                            </button>
                        </div>

                        <ReactionBar presentationSlug={presentation.slug} />
                    </footer>
                </div>
            </div>
        </>
    );
}