# JANNY — Travel creator journal

A premium, responsive editorial travel website concept for Janny, an Ethiopian travel creator. Built with Next.js App Router, TypeScript, Tailwind CSS, Motion, React Three Fiber, Three.js and Lucide icons. The experience is frontend-only; forms use local state and do not transmit or store data.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser. For a production check, run `npm run lint` and `npm run build`, then `npm start`.

## Pages and interactions

- Home: cinematic introduction, interactive 3D globe, destination feature, journal stories, gallery preview, recommendations and local newsletter demo.
- Destinations: searchable and region-filtered field guides with statically generated detail pages.
- Stories: category-filtered editorial index and statically generated article pages.
- Portfolio: responsive photography exhibition with a keyboard-friendly full-screen viewer.
- About, media kit, recommendations and contact pages.
- Search across sample destinations and stories; mobile navigation; simulated newsletter and validated contact form; print-to-PDF media kit.

## Content notes

- Sample stories, destinations, first-person copy, images and social destinations are demonstration content. Replace or verify them before publishing.
- Photography is served from Unsplash image URLs and requires an internet connection. The allowed image host is configured in `next.config.ts`.
- Media kit metrics are fictional examples and are visibly marked as demonstration data.
- Newsletter and contact submissions are not sent to a backend. The media-kit action opens the browser print dialog so it can be saved as a PDF.
- Social links point to platform homepages until Janny's verified profile URLs are supplied. The business email uses the reserved `.example` domain.

## Project structure

- `src/app`: App Router pages and global styling.
- `src/components`: reusable navigation, forms, gallery, globe and footer.
- `src/lib/content.ts`: editable sample destinations, stories and recommendations.
