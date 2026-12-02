Personal website, built with [Eleventy](https://www.11ty.dev/). Plain HTML and CSS: no client-side JavaScript apart from GoatCounter analytics, and Mermaid on pages that contain a diagram.

## Commands

```sh
pnpm install
pnpm start   # dev server with drafts, http://localhost:8080
pnpm build   # production build to _site/
```

## Layout

- `content/`: pages and posts (Markdown, Nunjucks). Put images next to the post that uses them; they're resized and converted to AVIF at build time.
- `_includes/`: layouts and components
- `css/`: `index.css` (tokens + base), `callouts.css`, `code.css` (posts only), `fonts.css`. Everything is inlined per page.
- `_config/`: filters and the build-time heading anchors
- `public/`: copied as-is to the site root (fonts, favicons)

## Writing

Front matter: `title`, `date`, `tags: [a, b]`, optional `description`, `lang: fr`, `toc: true`, `draft: true`.

Callouts use GitHub syntax:

```md
> [!Note] Optional title
> Body text. Types: Note, Tip, Important, Warning, Caution.
```

Mermaid diagrams: use a ` ```mermaid ` code block. The page loads Mermaid (from jsDelivr) only when it contains a diagram; without JS, the diagram source shows as text. Add `accTitle:` and `accDescr:` lines inside a diagram to describe it for screen readers.

Wrap code that contains `{{ }}` or `{% %}` in `{% raw %}…{% endraw %}`, otherwise Nunjucks will evaluate it.

## Fonts

* Font: https://fonts.google.com/specimen/Bricolage+Grotesque
* Font alt: https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next

## Inspiration

* https://karnbianco.co.uk/
* https://rknight.me/
* https://luke.hsiao.dev/
* https://www.zachleat.com/
* https://eva.town/
* https://jzhao.xyz/
* https://l.prry.uk/
* https://harrycresswell.com/
* https://lukealexdavis.co.uk/
