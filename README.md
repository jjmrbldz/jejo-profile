# jejo-profile

Portfolio of Jejomar Baldoza, Full-Stack AI Engineer. Live at https://jejo.stackhaven.tech.

Next.js 16 (App Router), React 19, Tailwind CSS 4 and shadcn/ui. Every page is static.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Where the content lives

All content is in one file: [`lib/profile.ts`](lib/profile.ts). The home page, the case-study pages,
the CV, the resume, the structured data, the sitemap and `llms.txt` all read from it. To change a job
title, add a bullet or publish a new case study, edit that file and nothing else. Set `LAST_UPDATED`
there when the content changes.

| Path | What it is |
|---|---|
| `app/(site)/page.tsx` | Home page and its `Person` / `ProfilePage` structured data |
| `app/(site)/work/[slug]/page.tsx` | One page per entry in `caseStudies` |
| `app/(print)/cv`, `app/(print)/resume` | The CV and the one-page resume as HTML, styled for A4 |
| `app/sitemap.ts`, `app/robots.ts` | Generated `sitemap.xml` and `robots.txt` |
| `app/opengraph-image.tsx` | The share card, rendered at build time |
| `app/llms.txt/route.ts` | A plain-text summary for AI assistants |
| `components/home/` | The sections of the home page |
| `components/cv/` | The CV sheet |
| `lib/shots.ts`, `assets/work/` | Case-study screenshots, statically imported for sizes and blur placeholders |
| `lib/tech.ts`, `components/tech.tsx` | Technology logos (Simple Icons) and the home page stack strip |

## Screenshots

Screenshots live in `assets/work/<case-study slug>/` as WebP at their native size, and are listed with
their alt text and caption in `lib/shots.ts`. They come from test and staging servers with test data.
Anything that names a client who has not agreed to be named is blurred before the file is added. The
image studio screens have the brand's logo and name blurred for that reason.

To add one: save it as WebP in the slug's folder, import it in `lib/shots.ts`, and add an entry with
`device: "desktop"` or `"phone"`. The first desktop screen leads the case-study page and the home card.

## Logos

Chips and the stack strip look up a logo by name in `lib/tech.ts`. A version number at the end of the
name is ignored, so "Next.js 16" finds the Next.js logo. Most logos come from Simple Icons. OpenAI,
Grok and AWS are not in that set, so `lib/extra-logos.ts` carries them from Lobe Icons. A name with no
logo, such as Playwright, shows as text.

## Writing

Articles are Markdown files in `content/writing/<slug>.md`, read by [`lib/writing.ts`](lib/writing.ts).
Start each with front matter:

```md
---
title: How I check brand images with Claude vision
description: One sentence for search results, under 160 characters.
date: 2026-12-02
tags: [Claude API, Vision, Structured outputs]
highlight: About $15 per 1,000 uploads
status: draft
---
```

- `status: draft` shows the article only in `npm run dev` (or with `SHOW_DRAFTS=1`), marked as a draft
  and set to noindex. Production never builds it.
- `status: published` adds it to `/writing`, the sitemap, `llms.txt` and the header nav. The Writing pages
  and nav link exist only while at least one article is published.
- Each article page carries `BlogPosting` structured data and its own canonical URL. When you cross-post
  to dev.to or Hashnode, set their canonical URL to the article on this site.
- **Share card:** every article gets its own card at `/og/writing/<slug>`: the title, the optional
  `highlight` in the accent colour, the author and the first three tags. The page's Open Graph and
  Twitter tags and its structured data all point to it.
- **Diagrams:** put `{{diagram:name | Caption}}` on a line of its own. It inlines
  `content/writing/diagrams/name.svg` in a framed figure. Style the SVG with the site's colour
  variables and a fallback, such as `fill: var(--foreground, #16181d)`, so it follows light and dark
  mode on the site and still renders when opened on its own.

## Update the CV and resume PDFs

The PDFs in `public/` are exported from the `/cv` and `/resume` pages, so they never drift from the site.

```bash
# 1. Start the site with the phone number in the environment.
CV_PHONE="+63 900 000 0000" npm run dev

# 2. In another shell, export both PDFs.
npm run cv:pdf
```

The phone number is kept out of the source on purpose. It is printed only when `CV_PHONE` is set, so it
appears in the PDFs and never in the public HTML. The script needs Chrome or Edge; set `CHROME_PATH` if
it is not found, and `CV_BASE_URL` if the site runs on another port.

## Search checklist after a deploy

1. Open `/sitemap.xml` and `/robots.txt` and confirm they use the live domain (`SITE_URL` in `lib/profile.ts`).
2. Submit the sitemap in Google Search Console and Bing Webmaster Tools.
3. Test the home page in Google's Rich Results Test. It should find a `ProfilePage`.
4. Paste the URL into LinkedIn's Post Inspector to refresh the share card.
