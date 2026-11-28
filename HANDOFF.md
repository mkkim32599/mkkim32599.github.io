# Handoff

Thanks for taking this on. Context first, because it changes what "good" means
here, then the rules that actually matter, then the open work.

## What this is

Minkyung Kim's personal academic site, built for PhD applications in
computational biology. The readers are admissions committees and principal
investigators. Many of them will open this with her CV in the other tab and
check that the two agree.

So the bar is credibility, not flair. A site that looks impressive but states
a publication status slightly wrong is worse than a plain one that is exact.

Live at https://mkkim32599.github.io/

## Running it

Node 20 or newer.

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Where things live

| Path | What it is |
|---|---|
| `src/content.ts` | **Every piece of copy on the site.** Hero, education, research, publications, skills, contact. Edit text here, not in components. |
| `src/index.css` | Tailwind v4 entry. Design tokens (colours, shadows, animations) live in `@theme`; `--color-brand` reshades most of the site. Components style themselves with Tailwind classes. |
| `src/components/*.tsx` | One component per section of the Figma design (Glass · Sticky Scroll). Scroll effects live in `src/hooks.ts`. |
| `public/posters/` | Conference poster PDFs, served as-is at the site root. |
| `src/assets/figures/` | Seven converted figures, SVG, not placed on the page yet. See the README in that folder. |

TypeScript and Tailwind CSS v4, no component library, no router. One page, hash anchors.

## Five things not to change

These are not style preferences. Getting them wrong has real consequences for
her applications.

**1. Do not edit facts.** Every number, title, author list, venue, date and
status in `src/content.js` was copied from her CV and publication records. If a
line reads awkwardly or breaks your layout, tell her. Do not rewrite it, round
a number, or shorten an author list to fit.

**2. Manuscript status wording is load-bearing.** Both papers say
"Major revision, revision in progress". Neither is published or accepted.
Never compress this to "published in npj Precision Oncology" or similar, in
copy, in a heading, in alt text, or in a meta tag. Claiming a publication she
does not have is the kind of error that ends an application.

**3. Keep the presenter attributions.** All six conference entries name who
actually presented. She presented only one of them; the other five were
presented by Sanghyuk Lee, Min Ji Kang or Hae In Park, with her as a
co-author. Dropping that line to tidy up a card would read as though she
presented all six.

**4. No em dashes or en dashes as punctuation.** Her rule, applied everywhere.
Use a comma, a full stop, parentheses, or rewrite. Hyphens in compound words
and date ranges are fine.

**5. Watch the two numbers that look contradictory.** `measured-vs-predicted.svg`
is labelled 0.852, which is that one sample. The body text quotes a mean
Spearman rho of 0.806 for malignant cells across the test set. Different
quantities. If you place the figure near that sentence, the caption has to make
the distinction, or a reader will think one of them is wrong.

## Open work

**The seven figures are converted but not placed.** They are the main thing
left. Suggested homes, but use your judgment:

| Figure | Where it would help |
|---|---|
| `application-pipeline.svg` | Research overview. The site currently explains the whole pipeline in prose only. |
| `model-architecture.svg` | Inside the HNE2Space project body, at the paragraph about the hierarchical multitask design. |
| `spatial-variable-types.svg` | Next to the "314 spatial variables" sentence. That is the hardest part to picture from text. |
| `tumor-compartments.svg` | Next to "five tumor-referenced compartments". |
| `data-curation.svg` | Near the curation paragraph, if the section is not already heavy. |
| `survival-km.svg` | At the TCGA-BRCA survival result. |
| `measured-vs-predicted.svg` | **Probably skip.** It duplicates the interactive compare slider in `Compare.jsx`. Pick one. |

**Mobile navigation is unfinished.** Below 820px `.nav__links` is set to
`display: none` and there is no menu button behind it. On a phone there is no
nav at all, only scrolling. Either build a menu or decide the page is short
enough not to need one, but right now it is a gap rather than a decision.

**Light theme only**, deliberately. `color-scheme: light` is set and there are
no `prefers-color-scheme` blocks. Adding dark mode is fine if you want it;
nothing is structured to prevent it.

**No analytics, sitemap, or robots.txt.** The favicon is an inline SVG with her
initials.

## Deployment gotchas

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes to GitHub Pages. Repo Settings, Pages, Source is set to GitHub
Actions.

**Do not change `base` in `vite.config.js`.** It is `"./"` so the same build
works whether the repo is served at the domain root or under a path. Changing
it to an absolute path will break the site if the repo is ever renamed.

**Files in `public/` are served as-is and are not fingerprinted.** Reference
them through `import.meta.env.BASE_URL`, the way `Publications.jsx` builds the
poster links. A hardcoded leading slash will break under a path prefix.

**Do not import the poster PDFs through the bundler.** They are large and are
meant to be fetched on click.

## Figure details

Full notes are in `src/assets/figures/README.md`, including why figures that
are mostly photographs are still SVG. Two things worth knowing up front:

Text in all seven is converted to paths, so nothing depends on a font being
installed, but the text is not selectable or editable.

`measured-vs-predicted.svg` is the one heavy file, 572 KB over the wire. The
others are 31 to 303 KB gzipped. If that one goes on the page, load it lazily.

## When in doubt

Layout, spacing, type scale, colour, motion, responsive behaviour: your call,
go ahead.

Anything that changes what the site *says* about her work: ask her first.
