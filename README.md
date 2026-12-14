# Kamaputra Kamaruddin — Portfolio

> Personal portfolio of Kamaputra Kamaruddin — final-year Bachelor of Computer Science (Hons.) student at Universiti Selangor (UNISEL), focused on data analytics, machine learning, and backend technology solutions.

🌐 **Live Website:** [Portfolio](https://kamaputra.site/)

---
## 🎮 Design

Retro 2000s console main menu × Pixel Nu-Metal HUD: matte, hard-edged, high-contrast, with animated pixel-art stage previews.

Controls: `↑/↓` move · `Enter` select · `Esc` back · `M` toggle sound effects. Gamepads work too: D-pad move · `A` select · `B` back.

---
## 📂 Project Structure

```text
kamaputra-portfolio/
├── astro.config.mjs             # Astro + React + Tailwind config
├── src/
│   ├── data/portfolio.ts        # ALL content: projects, skills, education, contact, menu
│   ├── layouts/HudLayout.astro  # HUD bar, control strip, SFX toggle, keyboard shortcuts
│   ├── pages/                   # index, projects, about, skills, credentials, contact
│   ├── components/              # GameMenu, ProjectsBoard, LoadoutBoard, TrophiesBoard, ContactTerminal + text FX
│   ├── styles/global.css        # Tailwind v4 theme tokens + component styles
│   └── utils/                   # sfx.ts (sound effects, off by default) · gamepad.ts (controller support)
├── public/
│   ├── CNAME                    # kamaputra.site
│   └── assets/images/           # forecast.jpg, Dashboard_Overview.png, Brain.jpg, kama.jpeg, icon.jpg …
├── scripts/pixel-art.py         # Generates the animated F1 pixel-art previews
├── diary-maintenance/index.html # Standalone page for diary.kamaputra.site
└── .github/workflows/deploy.yml # Builds & deploys to GitHub Pages (see "Going live")
```

---

## 💻 Running Locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + production build into dist/
```

---

## 🚀 Going live (when the redesign is approved)

1. Merge `redesign/pixel-nu-metal` into `main`.
2. **Before or right after the merge:** GitHub repo → Settings → Pages → Source → **GitHub Actions**. (The site now needs a build step, so the old "deploy from branch" setting would serve a blank site.)
3. The workflow builds and publishes automatically on every push to `main`. `public/CNAME` keeps the `kamaputra.site` domain.
