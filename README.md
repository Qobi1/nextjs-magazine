# Modern Magazine Template

A modern, content-focused magazine/blog template built with Next.js App Router, TypeScript, Tailwind CSS v4, and shadcn/ui (Radix components). It ships with article listing, dynamic article pages, category pages, dark mode, and a responsive layout.

## Prerequisites

- Node.js 18.18+ or 20+ (recommended LTS)
- PNPM, Yarn, or npm (choose one)
- Git (optional, for version control)

## Tech Stack

- Next.js 15 (App Router)
- React 18
- TypeScript
- Tailwind CSS v4
- shadcn/ui + Radix UI primitives
- next-themes for dark mode
- Vercel Analytics (optional)

## Getting Started

1) Install dependencies

Using pnpm:
```bash
pnpm install
```
Using npm:
```bash
npm install
```
Using yarn:
```bash
yarn
```

2) Run the development server
```bash
pnpm dev
# or: npm run dev
# or: yarn dev
```
Then open http://localhost:3000 in your browser.

3) Build for production
```bash
pnpm build
# or: npm run build / yarn build
```

4) Start the production server
```bash
pnpm start
# or: npm start / yarn start
```

## Project Structure

```
app/
  layout.tsx          # Root layout with theme provider, header, footer
  page.tsx            # Home page
  articles/
    page.tsx          # Articles listing with filters + search (client component)
    [id]/
      page.tsx        # Dynamic article page
      loading.tsx     # Route-level loading UI
  categories/
    page.tsx          # Categories index
    [slug]/
      page.tsx        # Category details page (static params)
      loading.tsx
  about/page.tsx
  contact/page.tsx
components/
  article-card.tsx, header.tsx, footer.tsx, theme-toggle.tsx
  ui/*                # shadcn UI components
lib/
  data.ts             # In-memory articles and categories
  utils.ts
public/               # Images and assets
```

## Environment Variables

None required for local development by default. Vercel Analytics loads without configuration; you can remove it from `app/layout.tsx` if undesired. If you add external services later (CMS, analytics), document them here.

## Styling

- Tailwind v4 is preconfigured via `postcss.config.mjs` and Tailwind dependencies.
- Global styles are imported in `app/layout.tsx` via `./globals.css`.

## Available Scripts

- dev: start the dev server
- build: create an optimized production build
- start: run the built app
- lint: run Next.js linting

## Data Model

Static demo data lives in `lib/data.ts`. Replace with your CMS or API as needed. Dynamic routes use `generateStaticParams` for article/category pages.

## Deployment

- Vercel (recommended): push to a Git repo and import on Vercel. Next.js 15 App Router is supported out of the box.
- Node server: build with `pnpm build`, start with `pnpm start` behind your preferred process manager.

## Notes

- Dark mode is handled by `next-themes` via the `ThemeProvider` in `app/layout.tsx` and the `ThemeToggle` component.
- The UI uses shadcn/ui components customized with Tailwind classes.
- Images are stored in `public/` and referenced by relative paths.
