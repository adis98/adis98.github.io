# Your academic site

A single-page site with tabbed navigation (About, Research, Publications, Teaching, CV, Contact), styled like an engineering title block / technical drawing — no framework, no build step, just HTML/CSS/JS.

## 1. Customize the content

Open `index.html` in any text editor and replace the bracketed placeholders:
- `Jordan Reyes` → your name (appears in the `<title>`, header, hero, and footer)
- `[Your University]`, `[Advisor Name]`, `[Lab / Group Name]`, etc. in the "title block" table
- The About paragraphs, project descriptions, publication entries, teaching table, and contact links

Colors, fonts, and spacing all live in `style.css` under the `:root { ... }` block at the top if you want to tweak the palette.

## 2. Add your CV

Drop your CV as a PDF at `assets/cv.pdf` (create the file with exactly that name), and the "Download CV" button on the CV tab will work automatically.

## 3. Preview locally (optional)

You don't need anything installed — just open `index.html` directly in a browser. If you want it served properly (some browsers restrict local file access):

```bash
cd site
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 4. Publish with GitHub Pages

1. Create a new repository on GitHub. If you want it at `https://<username>.github.io`, name the repo exactly `<username>.github.io`. Otherwise any name works and it'll be published at `https://<username>.github.io/<repo-name>`.
2. Push these files to the repo root (`index.html`, `style.css`, `script.js`, `assets/`):
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`.
5. Save. Your site will be live at the URL shown within a minute or two (may take a few minutes on first publish).

## 5. Keep it updated

Any time you push a change to `main`, GitHub Pages rebuilds automatically — no extra steps needed.
