# Portfolio Website

A clean, responsive, editorial **default landing page** for a personal product portfolio—built with pure HTML5, Vanilla CSS, and Vanilla JavaScript with zero build step required.

## Highlights

- **Warm editorial aesthetic** with a tactile paper-grain surface, light and dark theme toggle (respects system preference and persists choice), and a refined typography pairing (`Instrument Serif`, `Plus Jakarta Sans`, and `IBM Plex Mono`).
- **Single-file content configuration** — customize your name, headline, bio, stats, experience, social links, and all product case studies in [`js/portfolio-data.js`](js/portfolio-data.js).
- **Interactive case studies** — category filter tabs (`All`, `Web Apps`, `Mobile`, `Design Systems`, `Tools`) plus a keyboard-accessible slide-over drawer (`Esc` to close, `←`/`→` to browse projects).
- **Cohesive bespoke visuals** — optimized studio photographs in `assets/` (~890 KB total).
- **Contact section** — one-click email copy with toast feedback and a client-side validated contact form (ready to connect to Formspree, Resend, or your own API).
- **Accessible & fast** — semantic HTML5 landmarks, skip link, WCAG-conscious contrast, responsive mobile drawer, and `prefers-reduced-motion` support.

## Project Structure

```text
PortfolioWebsite/
├── index.html            # Semantic page structure & case study drawer
├── css/
│   └── styles.css        # Design tokens, light/dark themes, responsive layout
├── js/
│   ├── portfolio-data.js # Editable content config (edit this first)
│   └── app.js            # Rendering, filtering, modal, theme, form logic
├── assets/               # Optimized hero and project imagery
└── README.md
```

## Quick Customization

1. Open `js/portfolio-data.js` and replace the default `profile`, `projects`, `principles`, and `experience` entries with your own details.
2. Replace images inside `assets/` with your product visuals (recommended aspect ratios: `4:3` for hero, `16:9` for project cards).
3. Update the form submission handler inside `initContactForm()` in `js/app.js` to post to your preferred backend or form service.
4. Update `<title>` and Open Graph `<meta>` tags in `index.html`.

## Preview Locally

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Deploy to GitHub Pages

1. Commit and push these files to the `main` branch of `ques02/PortfolioWebsite`.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
