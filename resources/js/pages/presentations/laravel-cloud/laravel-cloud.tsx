import { Head, router } from '@inertiajs/react';
import {
    type SetStateAction,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import Sidebar from '@/components/sidebar';
import { loadTwitterWidgets } from '@/lib/twitter-widgets';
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
    reactionsUrl: string;
}

function getInitialStep(page?: number): number {
    return Math.max((page ?? 1) - 1, 0);
}

interface FloatingReaction {
    id: number;
    emoji: string;
    x: number;
}

export default function LaravelCloud({
    presentation,
    slide,
    page: initialPage,
    reactionsUrl,
}: PresentationProps) {
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const [footerVisible, setFooterVisible] = useState(true);
    const [stepState, setStepState] = useState(() => ({
        slide,
        step: getInitialStep(initialPage),
    }));
    const [floatingReactions, setFloatingReactions] = useState<
        FloatingReaction[]
    >([]);
    const nextIdRef = useRef(0);
    const currentSlideIndex = slide - 1;
    const currentSlideDef = slides[currentSlideIndex];
    const SlideComponent = currentSlideDef?.component;
    const maxSteps = currentSlideDef?.steps ?? 1;

    const toggleSidebar = useCallback(() => {
        setSidebarVisible((v) => !v);
    }, []);

    const toggleFooter = useCallback(() => {
        setFooterVisible((v) => !v);
    }, []);

    const step =
        stepState.slide === slide
            ? stepState.step
            : getInitialStep(initialPage);

    const setStep = useCallback(
        (value: SetStateAction<number>) => {
            setStepState((current) => {
                const currentStep =
                    current.slide === slide
                        ? current.step
                        : getInitialStep(initialPage);
                const nextStep =
                    typeof value === 'function' ? value(currentStep) : value;

                return { slide, step: nextStep };
            });
        },
        [initialPage, slide],
    );

    const addFloatingReaction = useCallback((emoji: string) => {
        const id = nextIdRef.current++;
        const x = Math.random() * 80 + 10;
        setFloatingReactions((prev) => [...prev, { id, emoji, x }]);
        setTimeout(() => {
            setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
        }, 2000);
    }, []);

    useEffect(() => {
        const channelName = `presentation.${presentation.slug}`;
        const handler = (event: { emoji: string }) => {
            addFloatingReaction(event.emoji);
        };
        if (!window.Echo) return;
        window.Echo.channel(channelName).listen('.reaction.added', handler);
        return () => {
            if (window.Echo) {
                window.Echo.leaveChannel(channelName);
            }
        };
    }, [presentation.slug, addFloatingReaction]);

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
            url.pathname = `/presentations/${presentation.slug}/slides/${slideNumber}`;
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
        syncUrlStep(step);
    }, [step, syncUrlStep]);

    useEffect(() => {
        loadTwitterWidgets();
    }, []);

    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'b' || e.key === 'B') {
                    e.preventDefault();
                    toggleSidebar();
                    toggleFooter();
                }

                return;
            }

            if (
                e.key === 'ArrowRight' ||
                e.key === 'ArrowDown' ||
                e.key === ' '
            ) {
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
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [
        slide,
        step,
        maxSteps,
        goToSlide,
        toggleSidebar,
        toggleFooter,
        setStep,
    ]);

    if (!SlideComponent) {
        return (
            <div className="flex h-screen items-center justify-center bg-white text-neutral-950">
                <p>Slide not found</p>
            </div>
        );
    }

    return (
        <>
            <Head title={`${presentation.label} — Slide ${slide}`}>
                <link rel="preconnect" href="https://platform.twitter.com" />
                <link rel="preconnect" href="https://syndication.twitter.com" />
                <link rel="preconnect" href="https://cdn.syndication.twimg.com" />
                <link rel="preconnect" href="https://pbs.twimg.com" />
            </Head>

            <div className="relative flex h-screen flex-col overflow-hidden bg-neutral-100 text-neutral-950">
                <div className="pointer-events-none absolute inset-0 bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:14px_14px] bg-fixed [--pattern-fg:rgb(0_0_0_/_0.06)]" />

                <Sidebar
                    slides={slides}
                    currentSlide={slide}
                    presentationSlug={presentation.slug}
                    visible={sidebarVisible}
                    onClose={toggleSidebar}
                />

                <div
                    className={cn(
                        'relative flex flex-1 flex-col transition-all duration-200',
                        sidebarVisible && 'ml-64',
                    )}
                >
                    <main className="flex flex-1 items-center justify-center p-4">
                        <div className="relative aspect-video w-full max-w-[min(96vw,calc((100vh-2rem)*16/9))] overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl">
                            <SlideComponent
                                step={step}
                                reactionsUrl={reactionsUrl}
                            />

                            {footerVisible && (
                                <div className="absolute right-5 bottom-4 text-sm text-neutral-400">
                                    {slide}/{slides.length}
                                </div>
                            )}
                        </div>
                    </main>
                </div>

                <div className="pointer-events-none fixed inset-x-0 bottom-0 h-40 overflow-hidden">
                    {floatingReactions.map((reaction) => (
                        <span
                            key={reaction.id}
                            className="absolute animate-float-up text-4xl"
                            style={{
                                left: `${reaction.x}%`,
                                bottom: '10px',
                            }}
                        >
                            {reaction.emoji}
                        </span>
                    ))}
                </div>
            </div>
        </>
    );
}
