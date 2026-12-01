# raghaw. — Portfolio

Responsive multi-page portfolio built with Next.js App Router, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `src/app` — route pages, metadata, sitemap and robots
- `src/components` — shared site shell and theme provider
- `src/data/content.ts` — editable profile, project, skill, experience and article data
- `public/resume` — place the verified downloadable PDF here

## Before publishing

Update the placeholder email and social links, confirm employment dates and education details, add an approved profile photograph and project screenshots, and set the canonical domain in `src/app/layout.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts`. Case study descriptions and article content are starter copy; replace them with verified details. The contact form opens a prepared email draft and does not transmit data to a server.
