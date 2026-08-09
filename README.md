# Pramath Srivastava — Portfolio Website

> **Software Engineer @ CodeFrontier** — Full-stack products, data platforms, AI workflows. Building scalable systems and shipping polished web experiences.

[![Live Demo](https://img.shields.io/badge/Live_Demo-pramathsrivastava.vercel.app-ff4b4b?style=for-the-badge&logo=vercel)](https://pramaths-portfolio-website.vercel.app)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com)
[![Built with HTML/CSS/JS](https://img.shields.io/badge/Built_with-HTML%2FCSS%2FJS-f6f4f2?style=for-the-badge&logo=html5)](https://developer.mozilla.org/en-US/docs/Web)

---

## 🌐 Live Site

**👉 [https://pramaths-portfolio-website.vercel.app](https://pramaths-portfolio-website.vercel.app)**

---

## ✨ Features

| Section | Description |
|---------|-------------|
| **Home** | Hero with animated intro, interactive toolbox (skills), feature sections with scroll-driven text reveals, achievements with certifications |
| **Projects** | anime.js-docs-style interactive cards: scrubbable equalizer (iMusic), cursor particle trail (Portfolio), draggable decision threshold (Depression Detector) |
| **Skills** | Categorized tech stack: Languages, Frontend, Backend, Data & ML, Cloud & DevOps, Tools |
| **Experience** | Timeline of professional experience, education, leadership roles, and certifications |
| **Documentation** | Full anime.js v4 documentation mirror with interactive demos |

---

## 🎨 Design Highlights

- **Custom animation engine** — Scroll-scrubbed timelines powered by anime.js v4 (bundled in `scripts.js`)
- **Theme-aware** — Light/dark/system modes with CSS custom properties
- **Reduced-motion support** — Respects `prefers-reduced-motion`
- **Fully responsive** — Mobile-first, breakpoints at 900px / 1200px
- **Accessible** — Semantic HTML, focus states, keyboard navigation

---

## 🛠 Tech Stack

```
Frontend:    HTML5, CSS3 (custom properties), Vanilla JS (ES6+)
Animation:   anime.js v4 (bundled), IntersectionObserver, CSS transitions
Icons:       Inline SVG
Fonts:       System UI stack (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)
Deploy:      Vercel (GitHub integration)
Dev Server:  Python http.server / any static host
```

---

## 📸 Screenshots

### Homepage — Hero & Toolbox
![Homepage Hero](https://raw.githubusercontent.com/Pramath02/Pramaths-Portfolio-Website/main/docs/screenshots/home-hero.png)

### Homepage — Feature Sections (scroll reveal)
![Feature Sections](https://raw.githubusercontent.com/Pramath02/Pramaths-Portfolio-Website/main/docs/screenshots/home-features.png)

### Homepage — Achievements
![Achievements](https://raw.githubusercontent.com/Pramath02/Pramaths-Portfolio-Website/main/docs/screenshots/home-achievements.png)

### Projects Page — Interactive Cards
![Projects Cards](https://raw.githubusercontent.com/Pramath02/Pramaths-Portfolio-Website/main/docs/screenshots/projects-cards.png)

### Experience Page
![Experience](https://raw.githubusercontent.com/Pramath02/Pramaths-Portfolio-Website/main/docs/screenshots/experience.png)

> **Note:** Screenshots will be added to `docs/screenshots/` — see [Contributing Screenshots](#contributing-screenshots) below.

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/Pramath02/Pramaths-Portfolio-Website.git
cd Pramaths-Portfolio-Website

# Serve locally (Python 3)
cd site && python3 -m http.server 8080
# → http://localhost:8080

# Or use any static server:
# npx serve site
# php -S localhost:8080 -t site
```

---

## 📁 Project Structure

```
Pramaths-Portfolio-Website/
├── site/
│   ├── index.html          # Homepage
│   ├── projects.html       # Interactive project cards
│   ├── skills.html         # Skills / tech stack
│   ├── experience.html     # Experience timeline
│   ├── assets/
│   │   ├── css/
│   │   │   └── styles.css  # Main stylesheet (minified)
│   │   ├── js/
│   │   │   └── scripts.js  # Bundled anime.js + custom animation engine
│   │   └── images/         # Favicon, logo, OG images
│   └── documentation/      # anime.js v4 docs mirror (60+ pages)
├── README.md
└── .gitignore
```

---

## 🎬 Animation Engine (scripts.js)

The core animation system (`scripts.js`) bundles **anime.js v4** and provides:

- **Scroll-driven timelines** — `featuresAnimation` scrubs feature sections on scroll
- **Chapter navigation** — Sidebar progress + click-to-scroll
- **Intro sequence** — Staggered fade-in on page load
- **IntersectionObserver fallbacks** — For sections outside the main gallery (e.g., Achievements)
- **Reduced-motion guard** — All animations respect `prefers-reduced-motion: reduce`

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| `< 900px` | Single column, off-canvas sidebar, stacked cards |
| `900–1199px` | Two column (sidebar + content), cards full-width |
| `≥ 1200px` | Three column (sidebar + interactive cards + content) |

---

## 🔧 Customization

### Colors (CSS Custom Properties)
```css
:root {
  --hex-red-1: #ff4b4b;     /* Primary accent */
  --hex-white-1: #f6f4f2;   /* Background */
  --hex-black-1: #0d0d0d;   /* Dark surface */
  --hex-fg-1: #252423;      /* Primary text */
  /* ...full palette in styles.css */
}
```

### Add a Project Card
Edit `site/projects.html` → add `<article class="proj-card">` inside `#projects-demos` with:
- `data-prune` SVG for the visual
- `anime.createTimeline()` for the interaction
- Anchor `id` matching the sidebar link

---

## 📝 Contributing Screenshots

1. Open the live site or local dev server
2. Take screenshots at 1440×900 (desktop) and 375×812 (mobile)
3. Save to `docs/screenshots/` with descriptive names:
   - `home-hero.png`, `home-features.png`, `home-achievements.png`
   - `projects-cards.png`, `projects-imusic.png`, `projects-portfolio.png`, `projects-depression.png`
   - `skills.png`, `experience.png`
4. Commit and push — README references these paths

---

## 📄 License

MIT License — feel free to fork and adapt for your own portfolio.

---

## 🤝 Connect

- **LinkedIn:** [pramathsrivastava](https://www.linkedin.com/in/pramathsrivastava/)
- **GitHub:** [Pramath02](https://github.com/Pramath02)
- **Email:** [pramath49babaji@gmail.com](mailto:pramath49babaji@gmail.com)
- **Phone:** +91 79053 26280

---

*Built with ☕ and late-night coding sessions. Deployed on Vercel.*