import AboutMe from './about-me';
import Background from './background';
import CommonDeploymentOptions from './common-deployment-options';
import Comparison from './comparison';
import FeatureShowcase from './feature-showcase';
import LetsSeeIfItIsThisSimple from './lets-see-if-it-is-this-simple';
import HeadsUp from './heads-up';
import HowCanWeDeployLaravelApps from './how-can-we-deploy-laravel-apps';
import ReactionsSlide from './reactions-slide';
import ShouldITryIt from './should-i-try-it';
import SocialLinks from './social-links';
import ThankYou from './thank-you';
import Title from './title';
import Tweet from './tweet';
import WhatIsLaravelCloud from './what-is-laravel-cloud';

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
        title: 'What is Laravel Cloud?',
        component: WhatIsLaravelCloud,
        steps: 1,
    },
    {
        id: 6,
        title: 'How can we deploy Laravel apps?',
        component: HowCanWeDeployLaravelApps,
        steps: 1,
    },
    {
        id: 7,
        title: 'Common deployment options',
        component: CommonDeploymentOptions,
        steps: 3,
    },
    {
        id: 8,
        title: "Let's see if it is this simple!",
        component: LetsSeeIfItIsThisSimple,
        steps: 1,
    },
    { id: 9, title: 'Reactions', component: ReactionsSlide, steps: 1 },
    { id: 10, title: 'Taylor Tweet', component: Tweet, steps: 1 },
    {
        id: 11,
        title: 'Should you give it a go?',
        component: ShouldITryIt,
        steps: 2,
    },
    { id: 12, title: 'Pros and cons', component: Comparison, steps: 2 },
    {
        id: 13,
        title: 'Features I could not mention',
        component: FeatureShowcase,
        steps: 1,
    },
    { id: 14, title: 'Thank You', component: ThankYou, steps: 1 },
    { id: 15, title: 'Social links', component: SocialLinks, steps: 1 },
];
