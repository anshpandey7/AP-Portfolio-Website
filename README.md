# AP. — Ansh Pandey | AI Engineer Portfolio

<div align="center">

  [![HTML5](https://img.shields.io/badge/HTML5-Semantic-0D0D0D?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-111111?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![WebGL](https://img.shields.io/badge/Graphics-OGL_WebGL-000000?style=for-the-badge&logo=webgl&logoColor=white)](https://github.com/oframe/ogl)
  [![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-1A1A1A?style=for-the-badge&logo=javascript&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

  <p align="center">
    <strong>A monochrome editorial portfolio showcasing intelligent systems at the intersection of AI, software, and embedded technology.</strong>
  </p>

  <p align="center">
    Built by <strong><a href="https://github.com/anshpandey7">Ansh Pandey</a></strong> — AI Engineer &amp; ECE Undergraduate.
  </p>

</div>

---

## ✦ Overview

**AP.** is a lightweight, high-contrast monochrome portfolio built with vanilla HTML, CSS, JavaScript (ES Modules), Tailwind CSS, and **OGL WebGL**. It pairs editorial typography and smooth scroll-driven storytelling with interactive 3D/shader motion — without requiring a heavy frontend build step.

---

## ✦ Features & Sections

1. **`AP.` Orbital Preloader & Morph Transition**
   - Intro screen featuring an SVG wavy-orbit dot animation around the `AP.` wordmark.
   - Smoothly shrinks, recolors (white → black), and lands directly onto the top-left navbar logo as the black backdrop fades away.
   - Supports click or `Esc` to skip and respects `prefers-reduced-motion`.

2. **Editorial Hero Section**
   - Responsive display typography (`EXPLORE MY PORTFOLIO`) with metallic gradient treatment and blur-to-sharp reveal.
   - Transparent portrait cutout overlaid across the headline.
   - Core focus areas: *Artificial Intelligence*, *Python & Backend Development*, and *Multi-Agent AI Systems & LLMs*.

3. **Scroll-Expanding About Me (`ScrollExpandMedia`)**
   - Scroll-driven sticky canvas that expands and unblurs using GPU-accelerated layers.
   - Highlights engineering background, focus areas, and quick actions to get in touch or view the resume.

4. **Horizontal Experience Timeline**
   - Vertical scroll mapped into horizontal spatial navigation with parallax dates, progress HUD, and jump controls:
     - **AlgoForce AI — AI Intern** (`Jul 2026 — Sep 2026`)
     - **SRMIST — Undergraduate Researcher** (`Sep 2026 — Present`)

5. **Featured Projects — WebGL Liquid Text-Card Carousel**
   - Powered by **OGL WebGL** with a liquid lens bending shader and smooth drag/arrow/keyboard navigation.
   - Minimal editorial text-box cards rendered as high-DPI canvas textures with direct GitHub links and a project detail modal:
     - **01 · Stock Price Movement Predictor** — [GitHub](https://github.com/anshpandey7/Stock-Price-Movement-Predictor)
       *Machine Learning · Python, Pandas, NumPy, Scikit-learn, yfinance*
     - **02 · TriGuard AI** — [GitHub](https://github.com/anshpandey7/Triguard-AI)
       *Multi-Agent AI · Python, FastAPI, Multi-Agent Systems*
     - **03 · HotelGPT** — [GitHub](https://github.com/anshpandey7/HotelGPT)
       *AI & Web Development · Next.js, TypeScript, Tailwind CSS*
     - **04 · DefectSense Edge** — [GitHub](https://github.com/anshpandey7/DefectSense-Edge)
       *Edge AI · Computer Vision · Python, Raspberry Pi 5, OpenCV, FastAPI, Llama*

6. **Contact & Footer**
   - Matches the monochrome dark aesthetic with a radial dot grid, oversized faint `LET'S BUILD` background typography, and staggered reveal animation.
   - One-click email copy + `mailto:` form modal alongside LinkedIn and GitHub links.

---

## ✦ Project Structure

```text
AP-Portfolio-Website/
├── index.html               # Single-page portfolio layout, loader, modals & scripts
├── FlexCarousel.css         # Styles for the WebGL project carousel & controls
├── flex-carousel.js         # OGL WebGL liquid carousel with canvas text-card textures
├── experience-section.js    # Horizontal scroll experience timeline controller
├── scroll-expand-media.js   # Scroll-driven About Me expansion engine
├── server.py                # Local development HTTP server (no-cache)
├── package.json             # Project metadata & run scripts
└── assets/
    ├── hero_portrait.png          # Hero portrait cutout
    ├── about_starry_castle_hq.jpg # About section backdrop
    ├── about_floating_light_hq.png# About section expanding artwork
    ├── string-tune.mjs            # Scroll progress/parallax runtime (ESM)
    └── string-tune.js             # Scroll progress/parallax runtime (UMD)
```

---

## ✦ Run Locally

No build step required — just serve the folder over HTTP so ES modules load cleanly.

```bash
git clone https://github.com/anshpandey7/AP-Portfolio-Website.git
cd AP-Portfolio-Website
python3 server.py 8080
```

Then open **http://localhost:8080** in your browser.

---

## ✦ Deployment

Because the site is static HTML/CSS/JS, you can deploy it directly on:
- **GitHub Pages**: **Settings → Pages → Branch: `main` / `/ (root)` → Save**
- **Vercel / Netlify**: Import the GitHub repository with no build command and output directory set to `/`

---

## ✦ Connect

- **Email**: [anshpandeyy7@gmail.com](mailto:anshpandeyy7@gmail.com)
- **LinkedIn**: [linkedin.com/in/ansh-pandey-a1a073264](https://www.linkedin.com/in/ansh-pandey-a1a073264/)
- **GitHub**: [@anshpandey7](https://github.com/anshpandey7)
- **Resume**: [View Resume](https://drive.google.com/file/d/1weUAyhWMvTgQJaX-SnNxwPRGE0YRQvat/view?usp=sharing)
