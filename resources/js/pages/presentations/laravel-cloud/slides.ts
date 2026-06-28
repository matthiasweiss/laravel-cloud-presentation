import Slide1Intro from './slide-1-intro';
import Slide2Why from './slide-2-why';
import Slide3Reactions from './slide-3-reactions';
import Slide3ThankYou from './slide-3-thank-you';
import Slide4Tweet from './slide-4-tweet';

export interface SlideProps {
    step: number;
    reactionsUrl: string;
}

export interface SlideDefinition {
    id: number;
    title: string;
    component: React.ComponentType<SlideProps>;
    steps: number;
}

export const slides: SlideDefinition[] = [
    { id: 1, title: 'Introduction', component: Slide1Intro, steps: 1 },
    { id: 2, title: 'Why Laravel Cloud?', component: Slide2Why, steps: 4 },
    { id: 3, title: 'Reactions', component: Slide3Reactions, steps: 1 },
    { id: 4, title: 'Taylor Tweet', component: Slide4Tweet, steps: 1 },
    { id: 5, title: 'Thank You', component: Slide3ThankYou, steps: 1 },
];
