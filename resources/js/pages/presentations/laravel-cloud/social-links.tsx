const githubUrl = 'https://github.com/matthiasweiss';
const xUrl = 'https://x.com/maziweiss';
const blueskyUrl = 'https://bsky.app/profile/matthiasweiss.at';

function GithubIcon() {
    return (
        <svg
            aria-hidden="true"
            className="h-12 w-12"
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.02c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18A10.9 10.9 0 0 1 12 6.16c.98 0 1.95.13 2.87.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.35.78 1.05.78 2.12v3.05c0 .31.21.67.79.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg
            aria-hidden="true"
            className="h-12 w-12"
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d="M18.9 2h3.36l-7.34 8.39L23.56 22H16.8l-5.29-6.92L5.45 22H2.09l7.85-8.98L1.66 2h6.93l4.78 6.32L18.9 2Zm-1.18 17.95h1.86L7.58 3.94h-2l12.14 16.01Z" />
        </svg>
    );
}

function BlueskyIcon() {
    return (
        <svg
            aria-hidden="true"
            className="h-12 w-12"
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d="M5.7 3.4C8.25 5.3 11 9.15 12 11.2c1-2.05 3.75-5.9 6.3-7.8 1.85-1.38 4.85-2.45 4.85.95 0 .68-.39 5.72-.62 6.54-.8 2.83-3.7 3.55-6.29 3.12 4.52.77 5.67 3.32 3.19 5.87-4.72 4.85-6.78-1.22-7.31-2.77-.1-.29-.15-.43-.12-.31-.03-.12-.02.02-.12.31-.53 1.55-2.59 7.62-7.31 2.77-2.48-2.55-1.33-5.1 3.19-5.87-2.59.43-5.49-.29-6.29-3.12C1.24 10.07.85 5.03.85 4.35c0-3.4 3-2.33 4.85-.95Z" />
        </svg>
    );
}

const linkClass =
    'text-neutral-800 transition-colors hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400';
const textLinkClass = `${linkClass} text-5xl leading-none font-semibold no-underline hover:underline`;

export default function SocialLinks() {
    return (
        <div className="flex h-full items-center justify-center px-20">
            <div className="grid w-fit grid-cols-[auto_auto] items-center gap-x-6 gap-y-8">
                <a
                    href={xUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X profile"
                    className={linkClass}
                >
                    <XIcon />
                </a>
                <a
                    href={xUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={textLinkClass}
                >
                    maziweiss
                </a>

                <a
                    href={blueskyUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Bluesky profile"
                    className={linkClass}
                >
                    <BlueskyIcon />
                </a>
                <a
                    href={blueskyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={textLinkClass}
                >
                    matthiasweiss.at
                </a>

                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className={linkClass}
                >
                    <GithubIcon />
                </a>
                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={textLinkClass}
                >
                    matthiasweiss
                </a>
            </div>
        </div>
    );
}
