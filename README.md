# Pelangi Orchid website

Static site (HTML, CSS, JS). No build step, no dependencies.

## Deploy on GitHub Pages

1. Create a repo and upload all files in this folder (keep the folder structure).
2. Repo Settings, Pages, Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`.
3. Site goes live at `https://<username>.github.io/<repo>/`.

## Files

```
index.html          main page
404.html            not-found page
DESIGN.md           colors, fonts, spacing, components
README.md           this file
.nojekyll           tells GitHub Pages to serve files as-is
css/styles.css      all styles (tokens at top)
js/main.js          mobile menu, footer year, WhatsApp order form
assets/logo.svg     logo
assets/favicon.svg  browser icon
assets/orchid.svg   hero illustration
```

## Edit

- Collection names and descriptions are placeholders in `index.html` (section `#koleksi`). Change them to what you really sell.
- Replace `assets/orchid.svg` with real photos: swap the `<img src>` in the hero and add `<img>` tags to the cards.
- WhatsApp number: search `6281996292978` in `index.html` and `js/main.js`.
- Colors: change the variables at the top of `css/styles.css`.
- Add `sitemap.xml` and `robots.txt` once you have a final domain.
