# Personal Website

A plain HTML/CSS/JS site, ready for GitHub Pages. No build step.

## Structure

```
index.html        # main page
css/styles.css    # styles (day + night colors are set at the top)
js/main.js        # day/night toggle + footer year
js/sprites.js     # pixel-art sprites (edit the grids to change the art)
assets/           # images, favicon, etc.
.nojekyll         # tells GitHub Pages to serve files as-is
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Publish to GitHub Pages

1. Create a repo on GitHub (name it `<your-username>.github.io` for a root URL,
   or any name for `https://<your-username>.github.io/<repo-name>/`).
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**, set Source to
   **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. Your site will be live in a minute or two.

Keep all links relative (e.g. `css/styles.css`, not `/css/styles.css`) so the
site works under a `/<repo-name>/` path too.
