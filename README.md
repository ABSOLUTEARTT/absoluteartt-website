# ABSOLUTEARTT® Website v0.2.2

This is the Astro-based implementation of the ABSOLUTEARTT® production website.

## Current Release

**v0.2.2**

Migrated production hosting and automated CI/CD deployment from AWS Lightsail to GitHub Pages (`www.absoluteartt.com`).

## Version History

- **v0.2.2** — Migrated hosting & CI/CD deployment to GitHub Pages (`www.absoluteartt.com`)
- **v0.2.1.2** — Mobile + Desktop Site footer refinement / final viewport work
- **v0.2.1** — Mobile responsive layout implementation
- **v0.1** — Desktop launch (Alpha)

## Setup

```sh
npm install
npm run build
npm run dev
```

## Architecture
- Built with Astro
- HTML + CSS
- Minimal JavaScript for hamburger menu toggle and theme selection

## Components
- `Header` - Top navigation, logo, and theme toggle
- `Menu` - Overlay hamburger menu
- `Films` - Grid layout of film and lab banners
- `StudioStatement` - Text block about the studio
- `Legend` - Icon legend
- `Newsletter` - Stay close & Correspondence form
- `Footer` - Bottom navigation and legal links
