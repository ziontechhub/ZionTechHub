# Zion Tech Hub website

React site with every public page pre-built as complete HTML.

- `npm run dev` starts a local copy.
- `npm run build` writes the finished site to `dist/`, including `sitemap.xml` and `llms.txt`.

## Where to change things

| What | File |
|---|---|
| Programs and curricula | `src/site/data/programs.js` |
| Packages and prices | `src/site/data/packages.js` |
| FAQs | `src/site/data/faqs.js` |
| Student testimonials | `src/site/data/testimonials.js` |
| Contact details and team | `src/site/data/site.js` |
| Guides | `src/site/data/articles.js` (articles from the staff dashboard are added at build time) |
| Page titles, descriptions and structured data | `src/site/lib/meta.js` |
| Colours, type and layout | `src/site/site.css` |

## Publishing

Pushing to `main` builds the site and uploads it to cPanel (ziontechub.com). Vercel builds a preview for every other branch. Server rules for cPanel are in `public/.htaccess`; the Vercel equivalent is `vercel.json`.
