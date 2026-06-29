import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    children: ReactNode;
    showIcon?: boolean;
}

export default function ExternalLink({
    children,
    className = '',
    rel,
    showIcon = true,
    target,
    ...props
}: ExternalLinkProps) {
    return (
        <a
            target={target ?? '_blank'}
            rel={rel ?? 'noreferrer'}
            className={`inline text-neutral-600 decoration-neutral-300 underline-offset-4 hover:underline ${className}`}
            {...props}
        >
            {children}
            {showIcon && (
                <span className="whitespace-nowrap">
                    <svg
                        aria-hidden="true"
                        className="-mt-1 ml-1 inline h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path d="M12.5 3a.75.75 0 0 0 0 1.5h1.94l-6.72 6.72a.75.75 0 1 0 1.06 1.06l6.72-6.72V7.5a.75.75 0 0 0 1.5 0V3.75A.75.75 0 0 0 16.25 3h-3.75Z" />
                        <path d="M4.75 5.5A1.75 1.75 0 0 0 3 7.25v8A1.75 1.75 0 0 0 4.75 17h8A1.75 1.75 0 0 0 14.5 15.25v-3a.75.75 0 0 0-1.5 0v3a.25.25 0 0 1-.25.25h-8a.25.25 0 0 1-.25-.25v-8A.25.25 0 0 1 4.75 7h3a.75.75 0 0 0 0-1.5h-3Z" />
                    </svg>
                </span>
            )}
        </a>
    );
}
