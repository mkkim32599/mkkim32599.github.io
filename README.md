# minkyung-site

Personal academic site for Minkyung Kim. React, TypeScript, Tailwind CSS v4 and
Vite, deployed to GitHub Pages.

## Where the content lives

Almost all wording is in **`src/content.ts`**: nav, hero, featured manuscripts,
education, research projects, publications, skills, coursework and contact
copy. Edit it there without touching components.

Facts in that file were copied from `grad-app/profile/master-cv-20261113.md` and
`grad-app/profile/publications.md`. Those stay the source of truth. When a
manuscript status or a number changes there, change it in `src/content.ts` too.

The nav items in `nav` should follow the order of the sections on the page
(Research, Skills, Publications, Contact).

## Photo

Two pre-cropped portraits are in `src/assets/` (`portrait-1.jpg`,
`portrait-2.jpg`). `hero.photoSrc` in `src/content.ts` picks which one shows;
set it to `null` for a placeholder.

## Figures

Figures live in `src/assets/figures/` (SVG, with WebP versions in `webp/`).
`src/assets/figures/README.md` describes each one.

- Research cards and the project sheet: `src/projectFigures.ts`, keyed by
  project title. Give each entry the image's intrinsic `width` and `height`,
  so the page reserves the space before the lazy image loads and nav jumps
  land on the right section.
- Figures carousel: `src/components/Figures.tsx`.
- "From prediction to survival" steps: `src/components/Pipeline.tsx`.

## Poster PDFs

Posters live in `public/posters/` and are served as-is. To add another, drop the
PDF there and add an entry to `presentations` in `src/content.ts` with a
`poster` path relative to the site root, such as `posters/My_Poster.pdf`.

## Layout and theme

Design tokens (colors, shadows, animations) are in the `@theme` block at the top
of `src/index.css`. `--color-brand` reshades most of the site.

Navigation (`src/components/Nav.tsx`):

- From `lg` (1024px) it is a vertical rail pinned to the right edge. The
  `gutter` utility in `src/index.css` widens the right padding at that size so
  content stays clear of it.
- Between `md` and `lg` it is a capsule at the top that hides while scrolling
  down.
- Below `md` the section links sit behind a menu button that opens them as a
  side panel (native `popover`).

## Running locally

```bash
npm install
npm run dev
```

Type-check, build and preview the production output:

```bash
npm run build
npm run preview
```

`npm run lint` runs oxlint.

## Branches and deploying

Work goes to `dev`; merging `dev` into `main` publishes the site.
`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push
to `main`.

`vite.config.ts` sets `base: "./"`, so the same build works as a user page
(`username.github.io`) or a project page (`username.github.io/repo`).
