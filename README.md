# Vaibhavi J Hiremath — portfolio

A Saturn-inspired, responsive personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, React Three Fiber, Drei, and Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Edit portfolio content

All biography, education, milestones, projects, technology groups, services, and program details live in [`src/content/site.ts`](./src/content/site.ts). Project routes are generated from each project's `slug`. Add only verified project information and links; optional demo and GitHub buttons appear only when their URLs are present.

The profile portrait is available at `public/images/vaibhavi-portrait.webp`; its editable alt text is in `src/content/site.ts`. Photography tiles and project covers remain visual placeholders; replace them with approved images and descriptive alt text. The current resume is a clearly marked placeholder at `public/resume.pdf`; replace it with a verified resume PDF using that filename.

## Contact form

With no Resend API key configured, submitting the form returns a visible mailto fallback and opens the visitor's email application.

For server-side email delivery, set:

```text
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=the_destination_email
RESEND_FROM_EMAIL=the_verified_sender_address
```

The sender address must be verified with Resend. The contact handler validates input and sends only on explicit form submission. Never commit environment files or API keys.

## Hero, footer, and environment settings

The hero headlines, skill chips, ghost-word marquee, express summary, tour stops, footer signature, and optional Instagram URL are in [`src/content/site.ts`](./src/content/site.ts). The geometric footer clock displays India Standard Time. Set `NEXT_PUBLIC_WHATSAPP_URL` to show a WhatsApp footer button; when unset, the footer shows LinkedIn instead. Instagram is omitted until `footerConfig.instagramUrl` has a real URL.

`NEXT_PUBLIC_BUILD_TIME` may be set explicitly at build time. Otherwise the Next.js config uses the latest Git commit date, falling back to the build timestamp when Git metadata is unavailable. `NEXT_PUBLIC_SITE_URL` remains the deployed origin used for metadata and sitemap generation. Copy [`.env.example`](./.env.example) to `.env.local` for local configuration; do not commit `.env.local`.

## Vercel deployment

1. Push the repository to a Git provider and import it in Vercel.
2. Keep the framework preset set to Next.js; Vercel detects the build and output settings automatically.
3. Add `NEXT_PUBLIC_SITE_URL` with the final HTTPS website origin. It is used by `sitemap.xml` and `robots.txt`.
4. Optionally add `NEXT_PUBLIC_WHATSAPP_URL` to show the WhatsApp button, and `NEXT_PUBLIC_BUILD_TIME` to override the Git/build timestamp.
5. To enable email, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `RESEND_FROM_EMAIL` in the Vercel project environment settings. The mailto fallback works without these values.
6. Deploy, then check every route, the contact fallback or configured provider, `/sitemap.xml`, `/robots.txt`, and the resume download.

## Remaining TODOs

- Replace `public/resume.pdf` with the real resume.
- Add the confirmed year for the Prajnotsava Social Media Head role.
- Confirm which project won the 2026 “Unmake” hackathon; update the journey and award details.
- Add the Hugging Face Spaces URL for AaharWise.
- Replace all three project cover placeholders with screenshots or approved cover art.
- Add approved photography-gallery images.
- Add a verified WhatsApp URL if that footer action is desired; no phone number is hardcoded.
- Add an Instagram URL to `footerConfig.instagramUrl` only when available.
- Set `NEXT_PUBLIC_SITE_URL` for the deployed domain.
- Set Resend environment variables if server-side contact email delivery is wanted.
