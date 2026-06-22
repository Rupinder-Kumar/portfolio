# Rupinder Kumar — Portfolio

A Next.js (App Router) personal portfolio site. Statically exported and built to
deploy on GitHub Pages.

## Stack

- Next.js 14 (App Router, static export)
- TypeScript
- Tailwind CSS
- IBM Plex Mono (headings/labels) + IBM Plex Sans (body), loaded via `next/font/google`

## Project structure

```
src/
  app/
    page.tsx              → homepage (hero, selected work, currently, contact)
    about/page.tsx         → about + career timeline
    contact/page.tsx       → contact page (info + form)
    portfolio/page.tsx     → all projects grid
    projects/[slug]/page.tsx → individual project detail pages
    sitemap.ts             → auto-generated sitemap.xml
    not-found.tsx          → 404 page
  components/              → Header, Footer, ProjectCard, ContactForm
  lib/data.ts               → all content: profile, skills, timeline, projects
public/
  robots.txt, .nojekyll
```

All copy and project data lives in **`src/lib/data.ts`** — edit that one file to
update your bio, timeline, skills, or projects without touching any page markup.

## Before you deploy

1. **Add your photo.** Drop a headshot at `public/headshot.jpg` and replace the
   placeholder block in `src/app/about/page.tsx` (currently shows your initials)
   with an `<Image src="/headshot.jpg" ... />`.

2. **Wire up the contact form.** The form in `src/components/ContactForm.tsx`
   posts to a placeholder Formspree endpoint. GitHub Pages only serves static
   files, so it can't run your own backend — Formspree (free tier) is the
   simplest fix:
   - Create a form at https://formspree.io
   - Replace `FORM_ENDPOINT` in `src/components/ContactForm.tsx` with your
     form's URL
   - (Alternatives: Getform, Web3Forms, or a Cloudflare Worker if you'd rather
     not depend on a third party.)

3. **Set your domain in `next.config.mjs` and `src/app/layout.tsx`.**
   - If deploying to `https://<username>.github.io/<repo>/`, set `repoName` in
     `next.config.mjs` to your repo name (it's already set to `portfolio`).
   - If deploying to a custom domain or a `<username>.github.io` root repo,
     set `repoName` to `''`.
   - Update `siteUrl` in `src/app/layout.tsx` and `src/app/sitemap.ts` to match
     your real domain.

## Run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build a static export

```bash
npm run build
```

Output goes to `./out` — a fully static site, ready to upload anywhere.

## Deploy to GitHub Pages

A workflow is already set up at `.github/workflows/deploy.yml`. To use it:

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages** and set **Source** to
   **GitHub Actions**.
3. Push to `main` — the workflow builds the site and deploys `./out`
   automatically. Your site will be live at
   `https://<username>.github.io/<repo>/`.

If you want a custom domain instead, add a `CNAME` file inside `public/`
containing your domain, point your DNS at GitHub Pages, and set `repoName`
to `''` in `next.config.mjs`.

## Accessibility & SEO notes

- Skip-to-content link, visible focus rings, and semantic landmarks throughout.
- Per-page metadata (title, description, Open Graph, Twitter cards) via the
  Next.js Metadata API.
- JSON-LD `Person` structured data in the root layout.
- Auto-generated `sitemap.xml` and `robots.txt`.
- Respects `prefers-reduced-motion`.
- Color contrast checked against WCAG AA on the warm paper background.
