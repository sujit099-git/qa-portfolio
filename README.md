# QA Test Engineer Portfolio

A clean, professional static portfolio website built with vanilla HTML, CSS, and JavaScript. Designed specifically for QA Test Engineers to showcase test automation, API testing, CI/CD, and performance testing expertise.

**Portfolio URL:** https://sujit099-git.github.io/qa-portfolio/

**Author:** Sujit Kumar Behera — Senior QA Analyst with 6.9 years experience in test automation (Playwright, Selenium), API testing (Postman, REST Assured), mobile testing (BrowserStack), and AI agent testing. Built scalable E2E frameworks for LLM-driven AI systems.

## Features

- **Modern Design** - Dark theme with teal accent, responsive across all devices
- **Performance Optimized** - No frameworks, minimal dependencies, fast loading
- **Accessible** - Semantic HTML, proper ARIA labels, keyboard navigation, reduced motion support
- **Animated** - Counter animations, scroll reveals, smooth transitions
- **SEO Ready** - Meta tags, semantic structure, Open Graph support
- **Easy to Customize** - Well-organized CSS variables, placeholder content clearly marked

## Quick Start

```bash
# Clone or download the files
# Open index.html in your browser to preview
# Or serve locally:
npx serve .
# Or with Python:
python -m http.server 8000
```

## Customization Guide

### 1. Personal Information

Edit `index.html` and replace:
- **Hero section**: Name, title, tagline
- **About section**: Your bio, experience summary
- **Contact section**: GitHub, LinkedIn, email links

### 2. Statistics (Hero)

Update the `data-count` attributes in the hero stats:
```html
<span class="stat__value" data-count="50+">0</span>
<span class="stat__value" data-count="95%">0%</span>
<!-- etc. -->
```

### 3. Skills

In the Skills section, modify:
- Skill categories
- Individual skills with proficiency levels (Expert/Advanced/Intermediate/Beginner)
- The CSS automatically colors badges based on level text

### 4. Projects (Most Important)

Replace the 6 placeholder projects in the Projects section with your real work. For each project, update:

```html
<article class="project-card" data-category="automation">
  <div class="project-card__header">
    <span class="project-card__tag">Category</span>
    <span class="project-card__tag">Primary Tech</span>
  </div>
  <h3 class="project-card__title">Project Name</h3>
  <p class="project-card__desc">2-3 sentence description of what you built and the problem it solved.</p>
  <ul class="project-card__highlights">
    <li>Quantifiable achievement (e.g., "Reduced test time 80%")</li>
    <li>Another metric or outcome</li>
    <li>Third highlight</li>
  </ul>
  <div class="project-card__tech">
    <span>Tech 1</span>
    <span>Tech 2</span>
    <!-- 3-5 technologies -->
  </div>
  <div class="project-card__links">
    <a href="YOUR_GITHUB_URL" class="project-card__link">Source</a>
    <a href="YOUR_DEMO_URL" class="project-card__link">Demo</a>
  </div>
</article>
```

**Project categories** (for filtering/styling): `automation`, `api`, `performance`, `mobile`, `strategy`

### 5. Colors & Theme

Modify CSS variables in `styles.css` at the top:

```css
:root {
  --color-primary: #00d4aa;      /* Main accent (teal) */
  --color-secondary: #3b82f6;    /* Secondary (blue) */
  --color-accent: #f59e0b;       /* Accent (amber) */
  --color-bg: #0a0f1a;           /* Background */
  --color-text: #e8ecf3;         /* Primary text */
  /* ... more variables */
}
```

### 6. Fonts

Currently uses Inter (UI) + JetBrains Mono (code). Change in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

And update `--font-sans` / `--font-mono` in CSS.

## Deployment

### GitHub Pages (Free)
1. Push to a GitHub repo named `yourusername.github.io` OR any repo
2. Settings → Pages → Source: "Deploy from a branch" → `main` / `/root`
3. Access at `https://yourusername.github.io` or `https://yourusername.github.io/repo-name`

### Netlify (Free)
1. Drag the folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Or connect your Git repo for auto-deploys

### Vercel (Free)
```bash
npx vercel
```

### Any Static Host
Upload the 3 files (`index.html`, `styles.css`, `script.js`) to any web server.

## Project Structure

```
├── index.html      # Main HTML structure
├── styles.css      # All styling (CSS custom properties, responsive, animations)
├── script.js       # Interactions (counters, scroll animations, smooth scroll)
└── README.md       # This file
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Accessibility Checklist

- [x] Semantic HTML5 elements
- [x] ARIA labels on interactive elements
- [x] Focus visible states
- [x] Color contrast (WCAG AA)
- [x] Reduced motion support
- [x] Keyboard navigation
- [x] Alt text for icons (decorative icons hidden)

## Performance

- **No external JS frameworks** - Only 3KB gzipped JS
- **CSS-only animations** where possible
- **IntersectionObserver** for efficient scroll handling
- **System fonts fallback** if Google Fonts blocked
- **Preconnect hints** for fonts

## License

MIT - Feel free to use for your own portfolio.

---

**Need help customizing?** The code is heavily commented. Search for "Placeholder" in `index.html` to find all spots needing your content.