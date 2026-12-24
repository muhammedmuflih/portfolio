# Muflih A · Developer portfolio

The source for my portfolio is in `site/`. The repository root contains the compiled files served by GitHub Pages at [muhammedmuflih.github.io/portfolio](https://muhammedmuflih.github.io/portfolio/).

## Run locally

```bash
cd site
npm ci
npm run dev
```

## Build

```bash
cd site
npm ci
npm run build
```

The Vite base path is `/portfolio/` because this is a project page. Use `npm run build` to include the postbuild step that renders the React portfolio into HTML. Check that `site/dist/index.html` contains the project titles, then copy the contents of `site/dist/` to the repository root before publishing. Keep `.nojekyll` in the root. The included PDF résumé is also served from the root.

[EVOQUE storefront](https://evoque.logicaimuflih.workers.dev/#products) · [GitHub](https://github.com/muhammedmuflih) · [LinkedIn](https://www.linkedin.com/in/muflih-a-b27644351/)

EVOQUE is a private repository; the portfolio links to its public storefront. Other project code links are shown only where a corresponding public repository was confirmed.
