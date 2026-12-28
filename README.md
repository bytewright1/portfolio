# Snilloc portfolio — React + TypeScript + Vite

## Included
- Both routed pages using Main Template: Home (/) and 404 (/404 and unmatched paths).
- Shared navigation, mobile menu, footer, CTA, all skills, four projects, four expandable jobs and six testimonials.
- All visible content, images, destinations and labels in src/data.ts.
- Colors in DESIGN; dimensions, responsive spacing and typography in src/styles.css.
- Desktop, tablet and phone rules at the template's 1440px and 810px boundaries.
- Animated skill and testimonial tracks; reduced-motion support.
- Existing template links are preserved, including generic demo destinations.

## Start
Use Node.js 20.19+ or 22.12+.
```sh
npm install
npm run dev
```
Production:
```sh
npm run build
npm run preview
```

## Fidelity and verification
This is a hand-authored standalone reconstruction from the inspected Framer layouts and screenshots, NOT a native Framer code export. The source was not compiled or rendered in a Vite browser here; exact pixel equivalence and runtime behavior have not been verified.
The original uses Inter Display, Manrope and Geist Mono. Manrope and Geist Mono load from Google Fonts. Inter Display uses a locally installed font when available, otherwise Google Inter is the fallback. For exact typography, supply licensed Inter Display webfont files and replace the local-only @font-face rule with those files.
Original image identifiers are retained as Framer CDN URLs. The image component retries the alternate CDN path if necessary. The CDN links could not be independently verified here; for production, verify each image, download it to public/images and update src/data.ts to your local paths. The original asset-reference snapshot is included in template-reference.json.
CSS animation approximates Framer ticker timing and hover behavior. Framer-specific character reveals, spring physics and the Lenis scroll plugin are not exported; native smooth scrolling is used instead. Layout, content, borders, colors and sizing are reconstructed from measured values.
The source contains only routed template pages; the loose subscription promo frame outside the routed page breakpoint is not included.
This delivery does not alter your Framer project.

## Deployment
The host must serve index.html for unknown routes so React can render the 404 screen.
public/_redirects supports Netlify-style SPA fallback. Configure the equivalent on other hosts.
Google Fonts and CDN-hosted images require internet access. Self-host them for offline use.

## Content
Edit src/data.ts. Replace the current GitHub/example.com/Cal.com/Google Docs demonstration links with real destinations if needed.
