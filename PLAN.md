# Portfolio build plan

## Routes
- `/`: Saturn-led introduction, positioning, CTAs, project and service previews, and confirmed highlights.
- `/about`: biography, education, leadership, photography placeholders, and resume download.
- `/journey`: chronological orbital timeline, awards, and certifications.
- `/projects` and `/projects/[slug]`: filterable project cards and data-driven case studies.
- `/stack`: grouped skill orbits without proficiency ratings.
- `/services`: four grounded service descriptions and working process.
- `/contact`: contact links, accessible form, and mailto fallback.
- Custom not-found page plus shared navigation, footer, metadata, sitemap, robots, JSON-LD, OG image, and Saturn favicon.

## Components
`Section`, `Card`, `Button`, `PageTransition`, `Starfield`, lazy `SaturnScene` with an SVG fallback, `OrbitTimeline`, `StackOrbit`, shared layout/navigation/footer, and route-specific sections.

## Design tokens
Deep indigo-black space (`#07060f`), Saturn gold/amber (`#e8c07a`), ring cream, violet, magenta, and teal nebula accents; display and body fonts; spacing, borders, focus, and motion tokens in CSS and Tailwind.

## Implementation sequence
1. Align the existing Vite project with the requested Next.js App Router, TypeScript, Tailwind, and motion stack; centralize all supplied facts in `src/content/site.ts`.
2. Build the shared responsive design system and navigation.
3. Implement all requested routes, project data, contact handling, metadata, and public assets.
4. Add reduced-motion-aware animation and lightweight Saturn fallback behavior.
5. Document local development, content/image/resume replacement, contact configuration, and Vercel deployment.
6. Run typecheck, lint, production build, and browser checks at 360px, 768px, and 1440px where browser tooling is available.
