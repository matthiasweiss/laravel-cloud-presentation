const twitterWidgetsScriptUrl = 'https://platform.twitter.com/widgets.js';

declare global {
    interface Window {
        twttr?: {
            widgets?: {
                load: (element?: HTMLElement) => void;
            };
        };
    }
}

export function loadTwitterWidgets(element?: HTMLElement | null) {
    if (window.twttr?.widgets) {
        window.twttr.widgets.load(element ?? undefined);
        return;
    }

    const loadWidgets = () => {
        window.twttr?.widgets?.load(element ?? undefined);
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${twitterWidgetsScriptUrl}"]`,
    );

    if (existingScript) {
        existingScript.addEventListener('load', loadWidgets, { once: true });
        return;
    }

    const script = document.createElement('script');
    script.src = twitterWidgetsScriptUrl;
    script.async = true;
    script.charset = 'utf-8';
    script.addEventListener('load', loadWidgets, { once: true });
    document.body.appendChild(script);
}
