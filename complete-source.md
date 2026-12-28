# React + TypeScript + Vite — complete source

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


## package.json

```json
{
  "name": "snilloc-portfolio",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "lucide-react": "^0.468.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "~5.7.2",
    "vite": "^6.0.5"
  }
}
```

## index.html

```text
<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><meta name="theme-color" content="#141414"/><meta name="description" content="Snilloc Hemingson — frontend engineer building fast, accessible web experiences."/><title>Snilloc Hemingson | Frontend Engineer</title><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700&family=Geist+Mono:wght@400&display=swap" rel="stylesheet"/></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>

```

## tsconfig.json

```json
{
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.node.json"
    }
  ]
}
```

## tsconfig.app.json

```json
{
  "compilerOptions": {
    "composite": true,
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2022",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  },
  "include": [
    "src"
  ]
}
```

## tsconfig.node.json

```json
{
  "compilerOptions": {
    "composite": true,
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2022",
    "lib": [
      "ES2022"
    ],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "noEmit": true,
    "strict": true
  },
  "include": [
    "vite.config.ts"
  ]
}
```

## vite.config.ts

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({ plugins: [react()] });

```

## src/main.tsx

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
const root = document.getElementById("root");
if (!root) throw new Error("Root element is missing");
createRoot(root).render(<StrictMode><App /></StrictMode>);

```

## src/data.ts

```ts
/** All template content, media, links, and labels. Edit here, not in the UI. */
export const CONTENT = {
  "site": {
    "name": "Snilloc Hemingson",
    "avatar": "https://framerusercontent.com/assets/09iP3LsDY2lg8MBoN4Qaf7Tj4U.png",
    "portrait": "https://framerusercontent.com/assets/SGC16Az5hPp3u3QBzoOv1pVcBQk.png",
    "contact": "https://cal.com/",
    "cv": "https://docs.google.com/",
    "copyright": "© 2026 — Copyright. All Rights reserved"
  },
  "nav": [
    {
      "label": "Skills",
      "href": "/#skills"
    },
    {
      "label": "Projects",
      "href": "/#projects"
    },
    {
      "label": "Experience",
      "href": "/#experience"
    },
    {
      "label": "Testimonials",
      "href": "/#testimonials"
    }
  ],
  "hero": {
    "status": "Available for work",
    "title": "Frontend Engineer.",
    "description": "Hi, I’m Snilloc Hemingson, a frontend engineer in the United States building fast, accessible web experiences. I focus on modern JavaScript frameworks and clean, scalable interfaces.",
    "worksLabel": "See my works",
    "contactLabel": "Contact Me"
  },
  "headings": {
    "skills": {
      "caption": "TECH STACK",
      "title": "Tools I Build With",
      "description": "A curated set of technologies I rely on to build modern web experiences"
    },
    "projects": {
      "caption": "PROJECTS",
      "title": "Projects I’ve Shipped",
      "description": "A range of projects demonstrating how I turn ideas into functional experiences"
    },
    "experience": {
      "caption": "EXPERIENCE",
      "title": "Where I’ve Worked",
      "description": "A summary of my professional journey and the impact I’ve made"
    },
    "testimonials": {
      "caption": "TESTIMONIALS",
      "title": "Don't just take my words for it",
      "description": "Words from people who’ve worked with me and experienced my process and results firsthand"
    }
  },
  "skills": [
    {
      "name": "HTML5",
      "image": "https://framerusercontent.com/assets/QUMZjLBEaefCugbhkaTAFcprOWQ.svg"
    },
    {
      "name": "CSS3",
      "image": "https://framerusercontent.com/assets/CPCoZIHh5IhKplr3oPeQOTLRy4A.svg"
    },
    {
      "name": "JavaScript",
      "image": "https://framerusercontent.com/assets/U4WwaSswiaWDacNalJbEKDXNj7w.png"
    },
    {
      "name": "React",
      "image": "https://framerusercontent.com/assets/1XkLbWWmnowcE9PvrezLNvsFZw.png"
    },
    {
      "name": "Nextjs",
      "image": "https://framerusercontent.com/assets/fS4jIkPM7ZdAr12rAtjx7LIbPjg.webp"
    },
    {
      "name": "Redux",
      "image": "https://framerusercontent.com/assets/dMTyUNYFKn4FNDoOM2XVPeWLI.png"
    },
    {
      "name": "TailwindCSS",
      "image": "https://framerusercontent.com/assets/ntr6KUGqNxMQW1AP6w7IPChNIM.png"
    },
    {
      "name": "Sass",
      "image": "https://framerusercontent.com/assets/v4EhMXccLQv14F1b1SCORd1fGck.webp"
    },
    {
      "name": "GSAP",
      "image": "https://framerusercontent.com/assets/JcVzC5vItQ6wJkBzEGg0u5viZyw.png"
    },
    {
      "name": "TypeScript",
      "image": "https://framerusercontent.com/assets/wfmZJb4V5pKZfdVVDZx1fggVXU.png"
    },
    {
      "name": "Netlify",
      "image": "https://framerusercontent.com/assets/7ke3hIoqfWHE2POE0JDsQleVfbI.svg"
    },
    {
      "name": "Git",
      "image": "https://framerusercontent.com/assets/RMsp0LaPuNuXwPhZgGHJWTPZWLY.svg"
    }
  ],
  "ticker": [
    {
      "image": "https://framerusercontent.com/assets/1XkLbWWmnowcE9PvrezLNvsFZw.png",
      "alt": "react logo"
    },
    {
      "image": "https://framerusercontent.com/assets/dMTyUNYFKn4FNDoOM2XVPeWLI.png",
      "alt": "redux logo"
    },
    {
      "image": "https://framerusercontent.com/assets/ntr6KUGqNxMQW1AP6w7IPChNIM.png",
      "alt": "tailwindcss logo"
    },
    {
      "image": "https://framerusercontent.com/assets/v4EhMXccLQv14F1b1SCORd1fGck.webp",
      "alt": "sass logo"
    },
    {
      "image": "https://framerusercontent.com/assets/JcVzC5vItQ6wJkBzEGg0u5viZyw.png",
      "alt": "GSAP logo"
    },
    {
      "image": "https://framerusercontent.com/assets/fS4jIkPM7ZdAr12rAtjx7LIbPjg.webp",
      "alt": "nextjs logo"
    },
    {
      "image": "https://framerusercontent.com/assets/U4WwaSswiaWDacNalJbEKDXNj7w.png",
      "alt": "Javascript logo"
    }
  ],
  "projects": [
    {
      "title": "CloudDesk",
      "description": "A modern dashboard interface designed to help teams manage tasks, track progress, and collaborate seamlessly in real time.",
      "source": "https://github.com/",
      "live": "https://example.com/",
      "image": "https://framerusercontent.com/assets/bfWflSyiePvgWvTpfV3BH9mRIY.png",
      "alt": "Project Mockup"
    },
    {
      "title": "Matcha Haven",
      "description": "A clean, calming website for a matcha brand, designed to showcase products, tell the brand story, and create a smooth, delightful shopping experience.",
      "source": "https://github.com/",
      "live": "https://example.com/",
      "image": "https://framerusercontent.com/assets/DG1YxtyYVAHQ8E7fDTizZ1D9Y0.png",
      "alt": "Project Mockup"
    },
    {
      "title": "Finova",
      "description": "A sleek fintech platform designed to simplify payments, track expenses, and give users clear insights into their financial activity.",
      "source": "https://github.com/",
      "live": "https://example.com/",
      "image": "https://framerusercontent.com/assets/ave6hFxnAPfdODBYQu2SOv4CLM.png",
      "alt": "Project Mockup"
    },
    {
      "title": "Eventra",
      "description": "A modern event discovery platform that helps users find, explore, buy tickets, and stay updated on events happening around them.",
      "source": "https://github.com/",
      "live": "https://example.com/",
      "image": "https://framerusercontent.com/assets/4SKRQanXe2Yb1UGTrc89mUfYY8.png",
      "alt": "Project Mockup"
    }
  ],
  "experience": [
    {
      "title": "Frontend Engineer — Paystack",
      "duration": "2023 — Present",
      "contributions": [
        "Built and maintained responsive user interfaces using modern JavaScript frameworks",
        "Collaborated with designers to deliver clean, user-focused experiences",
        "Optimized performance and improved page load times across key products"
      ]
    },
    {
      "title": "Frontend Engineer — Hubtel",
      "duration": "2022 — 2023",
      "contributions": [
        "Built responsive customer-facing interfaces for web products",
        "Worked closely with product and design teams to improve usability",
        "Optimized UI performance and reusable component structure"
      ]
    },
    {
      "title": "UI Engineer — Meta",
      "duration": "2021 — 2022",
      "contributions": [
        "Developed polished interface components for internal tools and product experiences",
        "Improved design consistency across multiple user flows",
        "Collaborated with cross-functional teams to ship high-quality features"
      ]
    },
    {
      "title": "Frontend Lead — Google",
      "duration": "2020 — 2021",
      "contributions": [
        "Crafted scalable web interfaces with a focus on speed and accessibility",
        "Contributed to clean component systems and maintainable codebases",
        "Helped refine user experiences through testing and iteration"
      ]
    }
  ],
  "testimonials": [
    {
      "name": "Daniel Carter",
      "role": "Product Designer, Stripe",
      "quote": "Working with Snilloc was seamless. His attention to detail and ability to translate design into smooth, functional interfaces really stood out.",
      "image": "https://framerusercontent.com/assets/BIKrk2jNPbjgqk1KIiOt21i28c.png"
    },
    {
      "name": "Michael Brown",
      "role": "UI/UX Designer, Adobe",
      "quote": "He has a strong eye for design and knows how to bring ideas to life on the web. Collaboration with him is always easy and productive.",
      "image": "https://framerusercontent.com/assets/wud5asxR22rV2WSRb526VDJgk.png"
    },
    {
      "name": "Emily Watson",
      "role": "Frontend Developer, Shopify",
      "quote": "Snilloc writes some of the cleanest code I’ve seen. He’s thoughtful, consistent, and always focused on performance and user experience.",
      "image": "https://framerusercontent.com/assets/plfPyU9U9DxoD47TDqzj1bNU0.png"
    },
    {
      "name": "Sarah Johnson",
      "role": "Software Engineer, Microsoft",
      "quote": "Snilloc is reliable and detail-oriented. He takes feedback well and continuously improves both the product and his workflow.",
      "image": "https://framerusercontent.com/assets/Ir7RsDIGqdl9NXRsjqxfC8LSeI.png"
    },
    {
      "name": "James Wilson",
      "role": "Product Manager, Atlassian",
      "quote": "He understands product thinking, not just code. That makes a big difference when building features that actually matter to users.",
      "image": "https://framerusercontent.com/assets/0t1mAkMD8DjLQwkEPKvWPvRdw.png"
    },
    {
      "name": "Olivia Martinez",
      "role": "Creative Developer, Webflow",
      "quote": "His work is clean, modern, and polished. He consistently delivers interfaces that feel intuitive and well-crafted.",
      "image": "https://framerusercontent.com/assets/fSilKlVeMn7BTOvTYqgkAXZeq8.png"
    }
  ],
  "footer": {
    "title": "Let’s Build Something Great",
    "description": "Let’s bring your ideas to life with thoughtful design and code",
    "bio": "I build fast, polished, and user-friendly products that deliver real value",
    "image": "https://framerusercontent.com/assets/9fw8QpQh9MDfYPE7lBglCTPZEU.png",
    "socials": [
      {
        "label": "GitHub",
        "href": "https://github.com/"
      },
      {
        "label": "Twitter",
        "href": "https://x.com/"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/"
      }
    ]
  },
  "labels": {
    "source": "Source Code",
    "live": "Live Website",
    "cv": "Download My CV",
    "home": "Go Back Home",
    "notFound": "Page not found!",
    "openMenu": "Open navigation",
    "closeMenu": "Close navigation",
    "skip": "Skip to content"
  }
} as const;

export const DESIGN = {
  "colors": {
    "dark": "rgb(20, 20, 20)",
    "charcoal": "rgb(24, 24, 24)",
    "white": "#ffffff",
    "muted": "rgba(255,255,255,0.4)",
    "subtle": "rgba(255,255,255,0.65)",
    "border": "rgba(255,255,255,0.05)",
    "outline": "rgba(255,255,255,0.75)",
    "green": "rgb(29,191,115)"
  },
  "layout": {
    "maxWidth": 1200,
    "desktopBreakpoint": 1440,
    "phoneBreakpoint": 810
  },
  "motion": {
    "tickerSpeed": 35
  }
} as const;

```

## src/App.tsx

```tsx
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ImgHTMLAttributes, ReactNode } from "react";
import { ArrowRight, ArrowUpCircle, ArrowDownCircle, Menu, X, Github, Twitter, Linkedin, Quote } from "lucide-react";
import { CONTENT as C, DESIGN } from "./data";

type ImageProps = ImgHTMLAttributes<HTMLImageElement>;
function Image({ src, alt = "", onError, ...props }: ImageProps) {
  return <img {...props} src={src} alt={alt} onError={event => {
    const image = event.currentTarget;
    if (!image.dataset.retried && image.src.includes("/assets/")) {
      image.dataset.retried = "true";
      image.src = image.src.replace("/assets/", "/images/");
    } else onError?.(event);
  }}/>;
}
function Button({ children, href, secondary = false, small = false, arrow = true }: {
  children: ReactNode; href: string; secondary?: boolean; small?: boolean; arrow?: boolean;
}) {
  const external = /^https?:/.test(href);
  return <a className={["button", secondary ? "secondary" : "primary", small ? "small" : ""].join(" ")}
    href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
    <span className="button-label">{children}</span>{arrow && <ArrowRight size={small ? 18 : 24} aria-hidden="true"/>}
  </a>;
}
function Brand() {
  return <a className="brand" href="/"><Image src={C.site.avatar} alt="" width={40} height={40}/><span>{C.site.name}</span></a>;
}
function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return <header className="site-header"><nav className="nav-inner" aria-label="Main navigation">
    <div className="brand-row"><Brand/><button className="menu-toggle" ref={toggleRef} aria-expanded={open}
      aria-controls="navigation-links" aria-label={open ? C.labels.closeMenu : C.labels.openMenu} onClick={() => setOpen(!open)}>
      {open ? <X size={28}/> : <Menu size={28}/>}</button></div>
    <div id="navigation-links" className={open ? "nav-links is-open" : "nav-links"}>
      {C.nav.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
      <Button href={C.site.contact} small>{C.hero.contactLabel}</Button>
    </div></nav></header>;
}
function SectionHeading({ section }: { section: keyof typeof C.headings }) {
  const heading = C.headings[section];
  return <div className="section-heading"><span className="caption">{heading.caption}</span>
    <h2>{heading.title}</h2><p>{heading.description}</p></div>;
}
function SkillTicker() {
  return <div className="skill-ticker"><div className="skill-track">
    {[0, 1].map(copy => <div className="skill-set" key={copy} aria-hidden={copy === 1 || undefined}>
      {C.ticker.map(item => <div className="skill-tile" key={item.image}><Image src={item.image} alt={copy ? "" : item.alt}/></div>)}
    </div>)}</div></div>;
}
function Hero() {
  return <section className="hero section"><div className="container hero-row">
    <div className="hero-details"><div className="hero-copy">
      <div className="status"><span className="ping"/>{C.hero.status}</div>
      <h1>{C.hero.title}</h1><p>{C.hero.description}</p>
      <div className="button-row"><Button href="/#projects" secondary arrow={false}>{C.hero.worksLabel}</Button>
        <Button href={C.site.contact}>{C.hero.contactLabel}</Button></div>
    </div><SkillTicker/></div>
    <div className="portrait"><Image src={C.site.portrait} alt={C.site.name} fetchPriority="high"/></div>
  </div></section>;
}
function Skills() {
  return <section id="skills" className="section alternate"><div className="container section-content">
    <SectionHeading section="skills"/><div className="skills-grid">{C.skills.map(skill =>
      <div className="skill-pill" key={skill.name}><Image src={skill.image} alt="" loading="lazy"/><span>{skill.name}</span></div>
    )}</div></div></section>;
}
function Projects() {
  return <section id="projects" className="section"><div className="container section-content">
    <SectionHeading section="projects"/><div className="project-grid">
      {C.projects.map(project => <article className="project-card" key={project.title}>
        <div className="project-image"><Image src={project.image} alt={project.alt} loading="lazy"/></div>
        <div className="project-details"><h3>{project.title}</h3><p>{project.description}</p>
          <div className="button-row compact"><Button href={project.source} secondary small arrow={false}>{C.labels.source}</Button>
            <Button href={project.live} small>{C.labels.live}</Button></div>
        </div></article>)}
    </div></div></section>;
}
function Experience() {
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set([0]));
  const toggle = (index: number) => setOpened(previous => {
    const next = new Set(previous); if (next.has(index)) next.delete(index); else next.add(index); return next;
  });
  return <section id="experience" className="section alternate"><div className="container section-content">
    <SectionHeading section="experience"/><div className="experience-list">
      {C.experience.map((job, index) => {
        const open = opened.has(index);
        return <article className="experience-card" key={job.title}>
          <div className="job-heading"><h4>{job.title}</h4><p>{job.duration}</p></div>
          <div id={"job-" + index} hidden={!open}><ul>{job.contributions.map(item => <li key={item}>{item}</li>)}</ul></div>
          <button className="experience-toggle" onClick={() => toggle(index)} aria-expanded={open}
            aria-controls={"job-" + index} aria-label={(open ? "Collapse " : "Expand ") + job.title}>
            {open ? <ArrowUpCircle size={24}/> : <ArrowDownCircle size={24}/>}</button>
        </article>;
      })}</div><Button href={C.site.cv}>{C.labels.cv}</Button></div></section>;
}
type Testimony = (typeof C.testimonials)[number];
function TestimonialCard({ item }: { item: Testimony }) {
  return <figure className="testimonial-card"><figcaption><div className="person">
    <Image src={item.image} alt="" loading="lazy"/><div><h6>{item.name}</h6><p>{item.role}</p></div>
  </div><Quote size={40} strokeWidth={1.5} className="quote-icon" aria-hidden="true"/></figcaption>
  <blockquote>{item.quote}</blockquote></figure>;
}
function Testimonials() {
  const rows = [C.testimonials.slice(0, 3), C.testimonials.slice(3)];
  return <section id="testimonials" className="section testimonials-section"><div className="container section-content">
    <SectionHeading section="testimonials"/><div className="testimonials">
      {rows.map((row, index) => <div className={"testimonial-window " + (index ? "reverse" : "")} key={index}>
        <div className="testimonial-track">{[0, 1].map(copy =>
          <div className="testimonial-set" key={copy} aria-hidden={copy === 1 || undefined}>
            {row.map(item => <TestimonialCard key={item.name} item={item}/>)}
          </div>)}</div>
      </div>)}</div></div></section>;
}
function Footer() {
  const socialIcons = [Github, Twitter, Linkedin];
  return <footer className="section footer"><div className="container footer-content">
    <section className="cta" style={{ "--cta-image": 'url("' + C.footer.image + '")' } as CSSProperties}>
      <h2>{C.footer.title}</h2><p>{C.footer.description}</p><Button href={C.site.contact}>{C.hero.contactLabel}</Button>
    </section>
    <div className="footer-main"><div className="footer-bio"><Brand/><p>{C.footer.bio}</p>
      <div className="socials">{C.footer.socials.map((social, index) => {
        const Icon = socialIcons[index];
        return <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}><Icon size={22} strokeWidth={1.8}/></a>;
      })}</div></div>
      <nav className="footer-links" aria-label="Footer navigation">{C.nav.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
    </div><p className="copyright">{C.site.copyright}</p>
  </div></footer>;
}
function NotFound() {
  const react = C.skills.find(skill => skill.name === "React");
  return <section className="not-found section"><div className="container">
    <h1 aria-label="404"><span>4</span><Image src={react?.image} alt="" width={48} height={43}/><span>4</span></h1>
    <p>{C.labels.notFound}</p><Button href="/">{C.labels.home}</Button>
  </div></section>;
}
export default function App() {
  const palette = Object.fromEntries(Object.entries(DESIGN.colors).map(([key, value]) => ["--" + key, value])) as CSSProperties;
  const home = window.location.pathname === "/" || window.location.pathname === "/index.html";
  return <div style={palette}><a href="#main" className="skip-link">{C.labels.skip}</a><Header/>
    <main id="main">{home ? <><Hero/><Skills/><Projects/><Experience/><Testimonials/></> : <NotFound/>}</main><Footer/></div>;
}

```

## src/styles.css

```css
/* Measured template styles: desktop >=1440, tablet 810–1439, phone <810. */
@font-face{font-family:"Inter Display";src:local("Inter Display");font-weight:100 900;font-display:swap}
:root{font-family:"Inter Display","Inter",sans-serif;color:#fff;background:#141414;font-synthesis:none;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box}
body,h1,h2,h3,h4,h6,p,figure,blockquote{margin:0}
body{min-width:320px}
a{color:inherit;text-decoration:none}
button{font:inherit;cursor:pointer}
img{display:block;max-width:100%}
button,a{-webkit-tap-highlight-color:transparent}
a:focus-visible,button:focus-visible{outline:2px solid #1dbf73;outline-offset:5px}
html{scroll-behavior:smooth;scroll-padding-top:108px}
[hidden]{display:none!important}
h1,h2,h3,h4,h6,.brand{font-family:"Manrope",sans-serif}
h1{font-weight:300;font-size:48px;line-height:1.1;letter-spacing:-.4px}
h2{font-weight:300;font-size:30px;line-height:1.4;letter-spacing:-.02em;text-wrap:balance}
h3{font-weight:300;font-size:26px;line-height:1.4;letter-spacing:-.01em}
h4{font-weight:300;font-size:22px;line-height:1.4;letter-spacing:-.04em}
h6{font-size:18px;font-weight:500;line-height:1.4}
p,blockquote,li{color:var(--muted);font-size:18px;font-weight:500;line-height:1.5}
.section{padding:120px 200px;background:var(--dark);overflow:clip}
.container{width:100%;max-width:1200px;margin-inline:auto}
.alternate{background:var(--charcoal)}
.section-content{display:flex;flex-direction:column;align-items:center;gap:40px}
.section-heading{width:100%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px}
.section-heading p{width:40%;text-wrap:balance}
.caption{font-family:"Geist Mono",monospace;font-size:10px;font-weight:400;line-height:1.6;background:var(--charcoal);border-radius:100px;padding:6px 12px}
.alternate .caption{background:var(--dark)}
.button{display:inline-flex;align-items:center;justify-content:center;gap:10px;flex-shrink:0;border-radius:80px;padding:12px 16px;font-family:"Inter Display","Inter",sans-serif;font-size:14px;font-weight:700;line-height:1.6;white-space:nowrap;transition:transform .25s,background .25s}
.button.primary{background:var(--white);color:var(--dark);border:1px solid transparent}
.button.secondary{background:transparent;color:var(--white);border:1px solid var(--outline)}
.button.small{padding:8px 12px}
.button:hover{transform:translateY(-2px)}
.button.secondary:hover{background:rgba(255,255,255,.06)}
.button-row{display:flex;align-items:center;gap:16px}
.button-row.compact{gap:10px}
.site-header{position:fixed;inset:0 0 auto;z-index:10;padding:24px 200px;background:var(--dark);border-bottom:1px solid var(--border)}
.nav-inner{max-width:1200px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:24px}
.brand-row{display:flex;align-items:center;justify-content:space-between;flex:1;gap:10px}
.brand{display:inline-flex;align-items:center;gap:10px;font-size:18px;font-weight:500;line-height:1.4;white-space:nowrap}
.brand img{width:40px;height:40px;object-fit:contain;border-radius:100px}
.nav-links{display:flex;align-items:center;gap:24px;font-size:16px}
.nav-links>a:not(.button):hover,.footer-links a:hover{color:var(--subtle)}
.menu-toggle{display:none;align-items:center;justify-content:center;width:36px;height:36px;border:0;border-radius:4px;background:#fff;color:#141414;padding:4px}
.hero{padding-top:180px;padding-bottom:140px}
.hero-row{display:flex;align-items:center;gap:40px}
.hero-details{flex:1;min-width:0;display:flex;flex-direction:column;gap:76px}
.hero-copy{display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.hero-copy h1,.hero-copy p{width:100%}
.status{display:flex;align-items:center;gap:10px;padding:8px 16px;border-radius:100px;background:var(--charcoal);color:var(--subtle);font-size:16px;line-height:1.6}
.ping{width:10px;height:10px;border-radius:50%;background:var(--green);box-shadow:0 0 0 4px rgba(29,191,115,.04);animation:ping 2s ease-in-out infinite}
.portrait{position:relative;flex:1;min-width:0;height:500px;border-radius:20px;background:var(--charcoal);overflow:hidden}
.portrait img{position:absolute;bottom:0;left:0;width:100%;height:426px;object-fit:cover;object-position:center}
.skill-ticker{width:90%;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 13.69%,#000 87.2%,transparent)}
.skill-track{display:flex;width:max-content;gap:20px;animation:skills-scroll 21s linear infinite}
.skill-set{display:flex;gap:20px}
.skill-tile{width:85px;height:85px;background:var(--charcoal);border-radius:12px;display:flex;align-items:center;justify-content:center}
.skill-tile img{width:48px;height:45px;object-fit:contain}
.skill-ticker:hover .skill-track{animation-duration:60s}
.skills-grid{width:70%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px}
.skill-pill{display:flex;align-items:center;justify-content:center;gap:8px;padding:16px 24px;border-radius:100px;background:var(--dark);border:1px solid var(--border);font-size:18px;font-weight:500;line-height:1.5;white-space:nowrap}
.skill-pill img{width:28px;height:24px;object-fit:contain}
.project-grid{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.project-card{min-width:0;background:var(--charcoal);border-radius:20px;padding:8px;display:flex;flex-direction:column;gap:12px;overflow:hidden}
.project-image{height:300px;border-radius:12px;overflow:hidden}
.project-image img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.project-card:hover .project-image img{transform:scale(1.035)}
.project-details{display:flex;flex-direction:column;align-items:flex-start;gap:20px;padding:40px 32px;border-radius:12px;background:var(--dark)}
.experience-list{width:70%;display:flex;flex-direction:column;gap:10px}
.experience-card{padding:24px;background:var(--dark);border-radius:20px;display:flex;flex-direction:column;align-items:flex-start;gap:24px}
.job-heading{display:flex;gap:10px;align-items:center;width:100%}
.job-heading h4{flex:1}
.job-heading p{text-align:right}
.experience-card ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:10px}
.experience-toggle{border:0;padding:0;display:flex;background:transparent;color:#fff}
.testimonials-section{padding-bottom:0}
.testimonials{width:100%;display:flex;flex-direction:column;gap:20px}
.testimonial-window{width:100%;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 13.69%,#000 87.2%,transparent)}
.testimonial-track{display:flex;gap:20px;width:max-content;animation:testimonials-scroll 43.43s linear infinite}
.testimonial-set{display:flex;gap:20px;width:1500px}
.reverse .testimonial-track{animation-direction:reverse}
.testimonial-window:hover .testimonial-track{animation-play-state:paused}
.testimonial-card{flex:1;min-width:0;display:flex;flex-direction:column;gap:48px;padding:24px;border-radius:16px;background:var(--charcoal)}
.testimonial-card figcaption{display:flex;align-items:center;gap:10px}
.person{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
.person img{width:48px;height:48px;border-radius:50%;object-fit:cover;flex-shrink:0}
.person>div{display:flex;flex-direction:column;gap:4px}
.quote-icon{color:var(--muted);flex-shrink:0}
.footer-content{display:flex;flex-direction:column;gap:40px}
.cta{isolation:isolate;position:relative;display:flex;flex-direction:column;align-items:center;gap:20px;overflow:hidden;border-radius:20px;padding:200px 84px;text-align:center;background-image:linear-gradient(rgba(0,0,0,.8),rgba(0,0,0,.8)),var(--cta-image);background-size:cover;background-position:48.9% 64.5%}
.cta p{width:40%;color:var(--subtle);text-wrap:balance}
.footer-main{display:flex;gap:10px;justify-content:space-between;padding-bottom:40px;border-bottom:1px solid var(--border)}
.footer-bio{flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.footer-bio>p{width:60%}
.socials{display:flex;gap:10px}
.socials a{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:100px;background:var(--white);color:var(--dark)}
.footer-links{flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:16px;font-size:16px;line-height:1.6}
.copyright{text-align:center}
.not-found{padding-top:358px;padding-bottom:150px}
.not-found>.container{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center}
.not-found h1{display:flex;align-items:center;gap:10px}
.not-found h1 img{object-fit:contain}
.not-found p{color:var(--subtle)}
.skip-link{position:fixed;top:8px;left:8px;z-index:20;padding:12px;background:#fff;color:#141414;transform:translateY(-200%)}
.skip-link:focus{transform:none}
@keyframes skills-scroll{to{transform:translateX(calc(-50% - 10px))}}
@keyframes testimonials-scroll{to{transform:translateX(calc(-50% - 10px))}}
@keyframes ping{50%{box-shadow:0 0 0 5px rgba(29,191,115,.08)}}
@media(max-width:1439.98px){
 p,blockquote,li{font-size:16px}
 .section{padding:96px 60px}
 .site-header{padding:24px 60px}
 .nav-inner{flex-direction:column;gap:0}
 .brand-row{width:100%}
 .menu-toggle{display:flex}
 .nav-links{display:none;width:100%;flex-direction:column;align-items:flex-start;padding-top:24px}
 .nav-links.is-open{display:flex}
 .hero{padding-top:180px}
 .hero-row{flex-direction:column;align-items:stretch}
 .hero-details{gap:32px}
 .portrait{flex:none;width:100%}
 .skill-ticker,.skills-grid,.experience-list{width:100%}
 .section-heading p{width:70%}
 .skill-pill{font-size:16px}
 .testimonials-section{padding-bottom:96px}
 .cta{padding:200px 60px}
 .cta p{width:70%}
 .footer-main{flex-direction:column;gap:40px}
 .footer-links{align-items:flex-end}
 .not-found{padding:228px 60px 90px}
}
@media(max-width:809.98px){
 .section{padding:60px 24px}
 .site-header{padding:24px}
 .brand{font-size:18px}
 .hero{padding-top:140px}
 .portrait{height:400px}
 .portrait img{height:328px;object-fit:cover}
 .section-heading p{width:100%}
 .project-grid{grid-template-columns:minmax(0,1fr)}
 .job-heading{align-items:flex-start;flex-direction:column}
 .job-heading p{text-align:left}
 .testimonial-window{mask-image:none}
 .testimonial-track{width:100%;animation:none}
 .testimonial-set{width:100%;flex-direction:column;gap:20px}
 .testimonial-set[aria-hidden="true"]{display:none}
 .testimonial-card{width:100%;flex:none}
 .quote-icon{display:none}
 .cta{padding:100px 24px}
 .cta p{width:100%}
 .footer-links{align-items:flex-start}
 .footer-bio>p{width:60%}
 .not-found{padding:228px 60px 90px}
}
@media(prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}
 *,*::before,*::after{animation:none!important;transition:none!important}
}

```

## public/_redirects

```text
/* /index.html 200

```

## .gitignore

```text
node_modules/
dist/
*.tsbuildinfo

```

## README.md

```text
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

```
