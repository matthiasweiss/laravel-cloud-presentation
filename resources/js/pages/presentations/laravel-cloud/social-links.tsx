import ExternalLink from '@/components/external-link';

const githubUrl = 'https://github.com/your-handle';
const twitterUrl = 'https://twitter.com/your-handle';

export default function SocialLinks() {
    return (
        <div className="flex h-full flex-col items-center justify-center px-20 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white">
                Find me online
            </h1>
            <div className="mt-12 flex flex-col gap-6 text-3xl text-neutral-300">
                <ExternalLink
                    href={githubUrl}
                    className="text-3xl text-neutral-300 decoration-neutral-600"
                >
                    github.com/your-handle
                </ExternalLink>
                <ExternalLink
                    href={twitterUrl}
                    className="text-3xl text-neutral-300 decoration-neutral-600"
                >
                    twitter.com/your-handle
                </ExternalLink>
            </div>
        </div>
    );
}
