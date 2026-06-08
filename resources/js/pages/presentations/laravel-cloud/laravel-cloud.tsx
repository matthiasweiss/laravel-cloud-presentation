import { Head, router, usePage } from '@inertiajs/react';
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
    page?: number;
}

function getPageStep(): number {
    const params = new URLSearchParams(window.location.search);
    const p = params.get('page');
    if (p) {
        const n = parseInt(p, 10);
        if (!isNaN(n) && n >= 1) return n - 1;
    }
    return 0;
}

export default function LaravelCloud({ presentation, slide, page: initialPage }: PresentationProps) {
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const [step, setStep] = useState(() => (initialPage ?? 1) - 1);
    const currentSlideIndex = slide - 1;
    const currentSlideDef = slides[currentSlideIndex];
    const SlideComponent = currentSlideDef?.component;
    const maxSteps = currentSlideDef?.steps ?? 1;

    const toggleSidebar = useCallback(() => {
        setSidebarVisible((v) => !v);
    }, []);

    const syncUrlStep = useCallback((newStep: number) => {
        const url = new URL(window.location.href);
        if (newStep === 0) {
            url.searchParams.delete('page');
        } else {
            url.searchParams.set('page', String(newStep + 1));
        }
        window.history.replaceState(null, '', url.toString());
    }, []);

    const goToSlide = useCallback(
        (slideNumber: number, initialStep: number = 0) => {
            if (slideNumber < 1 || slideNumber > slides.length) {
                return;
            }

            const url = new URL(window.location.href);
            url.pathname = `/${presentation.slug}/${slideNumber}`;
            if (initialStep > 0) {
                url.searchParams.set('page', String(initialStep + 1));
            } else {
                url.searchParams.delete('page');
            }
            router.visit(url.toString(), {
                preserveState: true,
                preserveScroll: true,
            });
        },
        [presentation.slug],
    );

    useEffect(() => {
        setStep(getPageStep());
    }, [slide]);

    useEffect(() => {
        syncUrlStep(step);
    }, [step, syncUrlStep]);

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

                if (step < maxSteps - 1) {
                    setStep((s) => s + 1);
                } else if (slide < slides.length) {
                    goToSlide(slide + 1, 0);
                }
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();

                if (step > 0) {
                    setStep((s) => s - 1);
                } else if (slide > 1) {
                    goToSlide(slide - 1, slides[slide - 2].steps - 1);
                }
            } else if (e.key === 'Escape') {
                router.visit('/');
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [slide, step, maxSteps, goToSlide, toggleSidebar]);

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
                            <SlideComponent step={step} />
                        </div>
                    </main>

                    <footer className="flex items-center justify-between border-t border-neutral-800 px-4 py-2">
                        <div className="flex items-center gap-2 text-xs text-neutral-500">
                            <button
                                onClick={() => {
                                    if (step > 0) {
                                        setStep((s) => s - 1);
                                    } else {
                                        const prevIdx = slide - 2;
                                        if (prevIdx >= 0) goToSlide(slide - 1, slides[prevIdx].steps - 1);
                                    }
                                }}
                                disabled={slide <= 1 && step <= 0}
                                className="rounded-md border border-neutral-700 px-3 py-1 transition-colors hover:border-neutral-500 hover:text-neutral-300 disabled:opacity-30 disabled:hover:border-neutral-700 disabled:hover:text-neutral-500"
                            >
                                Prev
                            </button>
                            <span>
                                {slide} / {slides.length}
                                {maxSteps > 1 && (
                                    <span className="ml-1 text-neutral-600">
                                        &middot; {step + 1}/{maxSteps}
                                    </span>
                                )}
                            </span>
                            <button
                                onClick={() => {
                                    if (step < maxSteps - 1) {
                                        setStep((s) => s + 1);
                                    } else {
                                        goToSlide(slide + 1, 0);
                                    }
                                }}
                                disabled={slide >= slides.length && step >= maxSteps - 1}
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