# Portfolio Starter (Vanilla HTML/CSS/JS)

A clean, responsive portfolio scaffold with intersection-based reveal animations, mobile nav, and light/dark theme toggler.

## Quick Start

1. Open `index.html` locally to preview.
2. Replace placeholder text with your content.
3. Drop your images into `assets/images/` and update `alt` text.

### Images to provide
- `assets/images/hero.jpg` (approx 960×1200 portrait)
- `assets/images/headshot.jpg` (square or 4:5 portrait)
- `assets/images/thumb1.jpg`, `thumb2.jpg`, `thumb3.jpg` (16:10, ~1280×800)

### Animation hooks
Add `data-animate="fade|slide-up|slide-left|zoom"` and optional `data-delay="120"` (ms) to any element. Elements reveal when scrolled into view (respects `prefers-reduced-motion`).

## Deploy to GitHub Pages

1. **Create a repo** on GitHub (e.g., `your-portfolio`).
2. Initialize & push:
   ```bash
   git init -b main
   git add .
   git commit -m "feat: initial portfolio scaffold with animations"
   git remote add origin https://github.com/<your-username>/your-portfolio.git
   git push -u origin main
   ```
3. Enable Pages: GitHub repo → **Settings → Pages** →  
   **Source:** *Deploy from a branch* → **Branch:** `main` → **Folder:** `/ (root)` → **Save**.
4. Your site will be live at `https://<username>.github.io/<repo>/`.

### Custom domain (optional)
- Add your domain in **Settings → Pages**, then create a DNS `CNAME` record pointing `www.example.com` ➜ `<username>.github.io`.

## Customize the look
- Edit CSS tokens at the top of `css/styles.css`:
  - `--primary` (accent color)
  - `--fs-900`, `--fs-800` (headline sizes)
  - `--space-8` (section spacing)
- Toggle theme programmatically by setting `<html data-theme="light|dark|auto">` or via the **Theme** button.

## Notes
- The résumé link points to `assets/Your-Name-Resume.pdf` — replace with your file or update/remove the link.
- All animations are progressive-enhancement and will disable for users who prefer reduced motion.
