# minkyung-site

Personal academic site for Minkyung Kim. React with Vite, deployed to GitHub Pages.

## Where the content lives

Almost everything you will want to change is in **`src/content.js`**. It holds the
hero text, education, research summaries, publications, skills, coursework, and
contact copy in one place, so you can edit wording without touching components.

Facts in that file were copied from `grad-app/profile/master-cv-20261113.md` and
`grad-app/profile/publications.md`. Those stay the source of truth. When a
manuscript status or a number changes there, change it in `src/content.js` too.

## Adding your photo

1. Put the image in `src/assets/` (for example `src/assets/portrait.jpg`).
2. At the top of `src/content.js`, add the import and point `photoSrc` at it:

```js
import portrait from "./assets/portrait.jpg";

export const hero = {
  // ...
  photoSrc: portrait,
};
```

The hero shows a dashed placeholder until `photoSrc` is set.

## Poster PDFs

Posters live in `public/posters/` and are served as-is. To add another, drop the
PDF there and add an entry to `presentations` in `src/content.js` with a
`poster` path relative to the site root, such as `posters/My_Poster.pdf`.

## Theme

The palette is defined as CSS custom properties at the top of `src/styles.css`.
The site is dark green. Changing `--green-700` and `--green-600` reshades most
of it.

## Running locally

```bash
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

`vite.config.js` sets `base: "./"`, so the same build works whether the repo is
published as a user page (`username.github.io`) or a project page
(`username.github.io/repo`). You do not need to change it.

1. Create an empty repository on GitHub.
2. Push this directory to it:

```bash
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

3. In the repository, open Settings, then Pages, and set **Source** to
   **GitHub Actions**.

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
