<div align="center">

# ⚡ KISHAN MARWADI — Full-Stack Developer

### AI Systems Builder · Web Developer · Deployment Enthusiast

A responsive personal portfolio built as a handcrafted **HTML/CSS/JavaScript** experience with a cyberpunk/pixel-art visual system, interactive effects, project navigation, skill search, theme controls, and responsive behavior.

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-39ff85?style=for-the-badge&logo=netlify&logoColor=white)](https://kishan-m.netlify.app/)
[![HTML5](https://img.shields.io/badge/HTML5-Structure-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Interactions-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?style=for-the-badge&logo=github)](https://github.com/kishan-sip-it/portfolio)

**🌐 [Open the live portfolio →](https://kishan-m.netlify.app/)**

</div>

---

## ✨ What is this?

This is my personal developer portfolio — built without a frontend framework so the visual system, interactions, responsiveness, and page behavior remain directly controlled in the source.

The site presents my background, technical stack, projects, experience, and contact information through a deliberately **retro terminal / pixel-cyberpunk** interface.

---

## 🎮 Experience & Interactions

- 🧭 Smooth section navigation
- 🔎 Skill search that highlights matching content
- 🌓 Theme control
- 🖱️ Custom pixel-style cursor and cursor trail
- 🌊 Animated background wave canvas
- 📱 Responsive navigation with mobile menu behavior
- 💥 Pixel/glitch-inspired hover effects
- 🎯 Interactive project cards and external links
- 📊 Project/experience statistics presentation
- ⌨️ Terminal-inspired hero panel
- ⚡ No framework runtime required

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 / custom CSS |
| Interaction | Vanilla JavaScript |
| Fonts | Press Start 2P, Share Tech Mono, Orbitron |
| Graphics | HTML Canvas + SVG/image assets |
| Deployment | Netlify |

---

## 🏗️ Architecture

```text
Browser
   │
   ▼
index.html
   │
   ├── Semantic page sections
   ├── Navigation / project links
   ├── Inline CSS visual system
   └── JavaScript interactions
          │
          ├── Cursor + trail
          ├── Wave canvas
          ├── Skill search
          ├── Theme controls
          ├── Responsive menu
          └── Project navigation
```

The project intentionally keeps the architecture simple: the browser loads the static HTML document and its assets, while JavaScript handles client-side interaction and visual effects.

---

## 📂 Project Structure

```text
portfolio/
├── index.html               # Complete portfolio page and UI logic
├── github-projects.js       # Renders the project cards from GitHub data
├── sync-github-projects.js  # Netlify build step: writes github-projects-data.js
├── kishan.pdf               # Résumé (generated from resume/resume.html)
├── resume/resume.html       # Résumé source
├── km-logo.png              # Portfolio favicon / personal logo
├── assets/og.png            # Link preview image (1200×630)
├── assets/projects/         # Screenshots of each live demo (<repo>.jpg)
└── README.md                # Project documentation
```

---

## 🚀 Run Locally

Because this is a static site, no package manager or build step is required.

### Option 1 — Open directly

Open `index.html` in a browser.

### Option 2 — Local HTTP server

With Python installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 3 — VS Code

Use a static-server extension such as Live Server and open `index.html`.

---

## 🌍 Deployment

The portfolio is deployed on **Netlify** and can be updated by pushing the latest repository changes through the connected deployment workflow.

**Live site:** https://kishan-m.netlify.app/

**Source:** https://github.com/kishan-sip-it/portfolio

---

## 🎨 Visual System

The UI is built around a small set of reusable visual primitives:

```text
BLACK       → primary background
PINK        → navigation, accents, emphasis
GREEN       → active/status elements
WHITE       → primary readable text
GREY        → secondary metadata
```

Typography intentionally uses pixel/terminal-inspired fonts to reinforce the developer-console aesthetic.

---

## 🔗 Featured Projects

The portfolio links visitors to projects in the GitHub account, including:

- **Kindling** — sales desk for small teams — [Live Demo](https://kindling-delta.vercel.app/)
- **AIVOA** — AI-assisted pharmaceutical complaint intake and triage — [Live Demo](https://aivoa-livid.vercel.app/)
- **UpTrendifyOS** — AI marketing workspace for agencies — [Live Demo](https://uptrendify-os.vercel.app/)
- **Aria** — AI technical interview simulator — [Live Demo](https://aria-inter-ai.vercel.app/)
- **LPFinder / ReuniteFind** — missing-person reporting and discovery platform — [Live Demo](https://lpfinder-flame.vercel.app/)
- **Samaaroh** — wedding-planning platform — [Live Demo](https://samaaroh.freehosting.dev/)
- **Wavelength** — frontend signup-wizard experience
- **TaskFlow** — full-stack task management application

Explore the source repositories from the portfolio's project section or directly through the GitHub profile.

---

## 🛠️ Development Notes

The portfolio deliberately avoids a framework dependency. This makes the page easy to host as static content while keeping the animation and interaction layer close to the browser APIs.

When modifying the project:

1. Preserve the existing CSS variables and visual tokens.
2. Keep responsive behavior intact.
3. Test navigation and interactive effects after UI changes.
4. Keep external project links current.
5. Keep `km-logo.png` available at the path used by the favicon declaration.

**Project cards** come from GitHub: each repo's description (first sentence = tagline) and its
"homepage" link. `github-projects.js` hides forks, the profile repo and this portfolio, puts
`FEATURED` repos first, and shows a screenshot when `assets/projects/<repo>.jpg` is listed in `SHOTS`.

**Résumé:** edit `resume/resume.html`, serve the folder (`python3 -m http.server`), then print
`/resume/resume.html` to PDF on US Letter with background graphics on, and save it as `kishan.pdf`.
It must stay one page.

---

## 👤 Author

**Kishan Marwadi**

- GitHub: https://github.com/kishan-sip-it
- Portfolio: https://kishan-m.netlify.app/

<div align="center">

### ⚡ Code · Build · Deploy · Repeat

</div>
