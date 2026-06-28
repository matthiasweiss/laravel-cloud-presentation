# Agent Notes

## Laravel Cloud presentation

- The deck lives in `resources/js/pages/presentations/laravel-cloud/`.
- Slide registration/order is controlled by `resources/js/pages/presentations/laravel-cloud/slides.ts`.
- The presentation shell is `resources/js/pages/presentations/laravel-cloud/laravel-cloud.tsx`.
- Slides are displayed inside a large centered 16:9 frame with `bg-[#0a0a0a]`.
- The area behind the slide frame uses a diagonal repeating-line pattern. Current spacing is `bg-[size:14px_14px]`.
- Slide number / total belongs inside the slide frame at bottom-right, currently `text-sm`.
- Text/content slides should align regular slide headers to the same vertical position using `pt-30` rather than vertical centering. Title/intro and special media slides may remain centered.
- Special slides such as the intro, QR/image/barcode slide, embedded tweet slide, and other image/media-only slides may remain centered.
- The embedded tweet slide is `tweet.tsx` and intentionally has no extra header, border, styled wrapper, or visible placeholder text around the tweet.
- Do not use small uppercase eyebrow/subheadings above slide headings; keep headings simple.
- For list-like slide content, use regular HTML unordered lists (`<ul>`) with default disc markers/list styling. Do not use manually typed bullet characters such as `•` or card-style lists unless requested.
- Do not reveal list items step-by-step unless explicitly requested; show all items at once by default.
- Slide component filenames should be based on the slide title/content in dash-case, without slide numbers, so slides can be reordered with minimal diffs.
- Component filenames should use dash-case, e.g. `external-link.tsx`, even when the exported React component is PascalCase.
- External links should use `resources/js/components/external-link.tsx` so they open in a new tab and include the external-link icon consistently.

## Checks

- Run `npm run types:check` after TypeScript/React changes.
