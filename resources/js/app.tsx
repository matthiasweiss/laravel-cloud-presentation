import './lib/echo';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from '@inertiajs/vite';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
    progress: {
        color: '#4B5563',
    },
});