# Portfolio

A dependency-free, filmic image-carousel portfolio. Pure HTML/CSS/JS, so it works on GitHub Pages with no build step.

## Make it yours
1. Open `main.js` and edit the `SITE` block at the top: name, tagline, about text, email, socials, hero images and projects.
2. Put your photos in an `images/` folder and reference them like `images/golden-hour/01.jpg`. The `picsum.photos` links are placeholders; replace them.
3. Tip: export images around 2000px on the long edge, JPG at ~80% quality, so the site stays fast.

## Publish on GitHub Pages
1. Create a repo (name it `yourusername.github.io` for a root URL, or anything else for `yourusername.github.io/repo`).
2. Upload these files (`index.html`, `styles.css`, `main.js`, `images/`) to the repo root.
3. Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
4. Your site goes live in about a minute.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Tweaks
- Colors and fonts: top of `styles.css` (`:root`).
- Grain strength: `.grain { opacity }`. Letterbox thickness: `.bar { height }`.
- Hero slide timing: the `7000` (ms) in `main.js`.
- Motion respects the visitor's "reduce motion" setting.
