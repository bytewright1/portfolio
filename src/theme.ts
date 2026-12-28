import { CONTENT, DESIGN } from "./data";

export { CONTENT };

export const THEME = {
  colors: DESIGN.colors,
  fonts: {
    display: "'Inter Display', 'Inter', sans-serif",
    body: "'Inter', sans-serif",
    heading: "'Manrope', sans-serif",
    mono: "'Geist Mono', monospace"
  },
  spacing: {
    sectionX: "200px",
    sectionY: "120px",
    tabletSectionX: "60px",
    tabletSectionY: "96px",
    phoneSectionX: "24px",
    phoneSectionY: "60px",
    gap: "40px"
  },
  layout: {
    maxWidth: "1200px",
    desktopBreakpoint: 1440,
    tabletMax: 1439.98,
    phoneBreakpoint: 810,
    phoneMax: 809.98
  },
  motion: DESIGN.motion
} as const;
