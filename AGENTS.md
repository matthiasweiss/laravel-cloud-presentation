# Agent Notes

## Laravel Cloud presentation

- The deck lives in `resources/js/pages/presentations/laravel-cloud/`.
- Slide registration/order is controlled by `resources/js/pages/presentations/laravel-cloud/slides.ts`.
- The presentation shell is `resources/js/pages/presentations/laravel-cloud/laravel-cloud.tsx`.
- Slides are displayed inside a large centered 16:9 frame with `bg-[#0a0a0a]`.
- The area behind the slide frame uses a diagonal repeating-line pattern. Current spacing is `bg-[size:14px_14px]`.
- Slide number / total belongs inside the slide frame at bottom-right, currently `text-sm`.
- Text/content slides should keep the main slide content centered unless the user asks otherwise.
- Special slides such as the intro, QR/image/barcode slide, embedded tweet slide, and other image/media-only slides may remain centered.
- The embedded tweet slide is `slide-4-tweet.tsx` and intentionally has no extra header, border, styled wrapper, or visible placeholder text around the tweet.
- Do not use small uppercase eyebrow/subheadings above slide headings; keep headings simple.
- Component filenames should use dash-case, e.g. `external-link.tsx`, even when the exported React component is PascalCase.
- External links should use `resources/js/components/external-link.tsx` so they open in a new tab and include the external-link icon consistently.

## Checks

- Run `npm run types:check` after TypeScript/React changes.
