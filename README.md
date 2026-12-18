# Abdul Nabeel A — Portfolio

Personal portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion and Lucide React.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Put it on GitHub

```bash
git init -b main
git add -A
git commit -m "Portfolio"
git remote add origin https://github.com/abdulnabeell/abdul-nabeel-portfolio.git
git push -u origin main
```

Create the empty `abdul-nabeel-portfolio` repository on github.com first (no README).

## Deploy on Vercel

1. Sign in at vercel.com with GitHub.
2. Add New → Project → import `abdul-nabeel-portfolio`.
3. Leave every setting as it is (Vercel detects Next.js) and click Deploy.

Every push to `main` redeploys the site. The site reads its own Vercel address automatically for
SEO tags, the sitemap and link previews. When you add a custom domain, set the environment variable
`NEXT_PUBLIC_SITE_URL` (for example `https://abdulnabeel.is-a.dev`) in the Vercel project settings and redeploy.

## Other builds

```bash
npm run build && npm start   # Node server, as on Vercel or Render
npm run build:static         # Plain static site in /out for any static host
```

## Editing content

All text lives in `lib/data.ts` (experience, skills, projects, certifications, links). Components read from it, so you rarely need to touch them.

### Project screenshots

Catlo.ai, MGM Artisan Glaziers, Yes Green Builders and Cherry Doodle use real screenshots of their
live home pages (`public/projects/`). The Hospitality system shows a neutral wireframe until you add
an image:

1. Save a 16:10 screenshot (2752×1720 is ideal for sharp retina display) as `public/projects/<name>.webp`.
2. In `lib/data.ts`, add `image: "/projects/<name>.webp"` to that project.


### Updating the resume

Replace `public/resume/Abdul_Nabeel_A_Resume.pdf` (keep the file name, or update `site.resume` in `lib/data.ts`).

## Social preview

`app/opengraph-image.tsx` generates the image shown when the link is shared on LinkedIn, WhatsApp or X.

## Structure

```
app/            layout (SEO metadata, JSON-LD), page, sitemap, robots, icon
components/     Nav, Hero, About, Experience, Skills, Projects, ProjectVisual,
                ProjectMedia, Education, Contact, Footer, BackToTop, Reveal, SectionHeader, Intro
lib/data.ts     all content
public/resume/  downloadable CV
```

## Design tokens

Paper `#F8F8F6`, ink `#171717`, secondary `#777777`, borders `#E5E5E2`, sage accent `#A3B18A`.
Small secondary text uses `#5E5E5E` so it meets WCAG AA contrast; the accent is only used for fills, never for text.
Typeface: Schibsted Grotesk (self-hosted via Fontsource, no external font requests).
All motion respects the visitor's reduced-motion setting.
