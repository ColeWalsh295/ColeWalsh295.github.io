# Personal website — Cole Walsh

A single-page personal site (plain HTML/CSS/JS, no build step) designed for GitHub Pages.

## Files
- `index.html` — page content and structure
- `styles.css` — design system (warm ink + signal-yellow palette)
- `script.js` — nav, scroll progress, and reveal-on-scroll animations
- `.nojekyll` — tells GitHub Pages to serve files as-is

## Preview locally
Just open `index.html` in a browser, or serve it:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages
1. Push this repo to GitHub (branch `main`).
2. Repo **Settings → Pages**.
3. Under **Build and deployment**, set **Source: Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
5. Your site publishes at `https://<username>.github.io/<repo>/` within a minute or two.

> For a root domain like `https://<username>.github.io/`, name the repo `<username>.github.io`.

## To fill in later
- **LinkedIn** and **Google Scholar** links — search for `data-edit=` in `index.html`.
- Optional: a headshot, links to specific papers/patents, and an Open Graph share image.
