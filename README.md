# Arun Chacko · Portfolio and online résumé

A one-page portfolio that works as a résumé: who Arun is, selected work as short case studies, experience, skills, about and contact. It also prints (or saves as PDF) as a clean one-column résumé.

Built with React 19 and Vite. No UI framework; plain CSS with design tokens.

## Run it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm test           # tests
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Edit the content

Every word on the site lives in **`src/content/profile.js`**. You shouldn't need to touch any component to update the site.

Gaps are written as `todo("hint")` or `todo("hint", "suggested wording")`. They show on the page as dashed amber markers, so nothing half-finished goes live by accident. To fill one, replace the whole `todo(...)` call with a plain string:

```js
role: todo("Your job title at KPMG"),   // before
role: "Senior Visual Designer",         // after
```

See what's left at any time:

```bash
npm run check:placeholders              # lists them
npm run check:placeholders -- --strict  # fails if any are left (use before deploying)
```

Other things you can set in `profile.js`:

- **Project cover images:** add `image: importedImage` and `imageAlt: "..."` to a project. Without one, a designed typographic cover is shown.
- **Portrait:** import a photo and set `profile.portrait`; it shows in the About card.
- **Résumé PDF:** put the file in `public/` and set `profile.resumePdf` to its file name.
- **Phone:** set `profile.phone` to show a call button.

Also update `index.html` once the final address is known: add the canonical link and use the full address in `og:url` and `og:image` (a `TODO(Arun)` comment marks the spot).

## Structure

```
index.html                 page shell, SEO and link-preview tags, theme script
public/                    favicon, share image (og-image.png), manifest
src/content/profile.js     all site content
src/components/            one component per section
src/hooks/                 theme, active menu item, scroll reveal
src/styles/global.css      design tokens, layout, dark theme, print résumé
scripts/check-placeholders.mjs
```

## Deploy

`npm run build` writes a static site to `dist/`. Asset paths are relative, so it works on a custom domain or a GitHub Pages project path. Upload `dist/` to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

## Checks

GitHub Actions runs the tests and the build on every push and lists any placeholders left.
