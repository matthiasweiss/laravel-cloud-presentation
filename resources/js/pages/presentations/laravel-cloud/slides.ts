import AboutMe from './about-me';
import Background from './background';
import ButIsItActuallyThatSimple from './but-is-it-actually-that-simple';
import CommonDeploymentOptions from './common-deployment-options';
import HeadsUp from './heads-up';
import ReactionsSlide from './reactions-slide';
import ThankYou from './thank-you';
import Title from './title';
import Tweet from './tweet';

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
    { id: 1, title: 'Title', component: Title, steps: 1 },
    { id: 2, title: 'Introduction', component: AboutMe, steps: 1 },
    { id: 3, title: 'Background', component: Background, steps: 1 },
    { id: 4, title: 'What this is', component: HeadsUp, steps: 1 },
    {
        id: 5,
        title: 'Common deployment options',
        component: CommonDeploymentOptions,
        steps: 2,
    },
    {
        id: 6,
        title: 'But is it actually that simple?',
        component: ButIsItActuallyThatSimple,
        steps: 1,
    },
    { id: 7, title: 'Reactions', component: ReactionsSlide, steps: 1 },
    { id: 8, title: 'Taylor Tweet', component: Tweet, steps: 1 },
    { id: 9, title: 'Thank You', component: ThankYou, steps: 1 },
];
