# Chavishka Silva | Portfolio

A fast, terminal-inspired developer portfolio with a 3D hero, a Ctrl+K command palette, filterable projects and a contact form. Static HTML + Tailwind CSS + three.js, deployed on Netlify.

Live site: https://chavishka-silva.netlify.app

## Features

| Feature | Details |
| --- | --- |
| 3D hero | three.js scene bundled with esbuild and code-split so the page loads fast |
| Command palette | Press Ctrl+K to jump to any section or project |
| Project showcase | Filterable project cards with generated SVG mock-up images |
| Terminal-style design | Dark cyber theme, documented in cyber_refined_portfolio/DESIGN.md |
| Contact form | Reach-out form on the page |
| CV download | Downloadable PDF CV |

## Tech stack

| Area | Tools |
| --- | --- |
| Markup and logic | HTML, vanilla JavaScript |
| Styling | Tailwind CSS 3 (forms and container-queries plugins) |
| 3D | three.js |
| Build | esbuild, Tailwind CLI, Node scripts |
| Hosting | Netlify (static) |

## Getting started

```bash
git clone https://github.com/CodeVoyagerXX/Portfolio2.git
cd Portfolio2
npm install
npm run build
```

The build compiles the CSS, bundles the 3D scene and copies a clean static site into deploy/. Serve that folder with any static server.

## Scripts

| Script | What it does |
| --- | --- |
| npm run build | Full production build (CSS, 3D, deploy folder) |
| npm run build:css | Compile and minify Tailwind into assets/styles.css |
| npm run watch:css | Rebuild CSS on change |
| npm run build:3d | Bundle src/core3d.js with esbuild |
| npm run watch:3d | Rebuild the 3D bundle on change |
| npm run build:deploy | Copy the required files into deploy/ and check they exist |

## Project structure

```text
index.html          page markup
script.js           UI behaviour
features.js         command palette and extras
styles.css          Tailwind source
src/                3D scene source (core3d.js, core-scene.js)
assets/             built CSS and 3D bundles
tools/              deploy prep script and project image generator
netlify.toml        Netlify config
```

## Contact

Chavishka Silva, Full-Stack Developer. Portfolio: https://chavishka-silva.netlify.app
