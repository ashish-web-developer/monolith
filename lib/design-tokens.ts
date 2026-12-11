/**
 * MONOLITH Design System Tokens
 *
 * Architectural editorial palette anchored in warm ivory, limestone,
 * deep charcoal, and restrained burnt terracotta.
 */

export const colors = {
  bg: {
    primary: "#F5F2EB", // Warm ivory / off-white
    secondary: "#EAE5DA", // Limestone / warm grey
    tertiary: "#DFD9CC", // Deepened travertine surface
    dark: "#1A1917", // Obsidian charcoal for high-contrast architectural sections
  },
  text: {
    primary: "#1C1B19", // Deep charcoal
    secondary: "#5C5852", // Muted warm grey
    tertiary: "#857F76", // Subtle stone annotation grey
    inverse: "#F5F2EB", // Warm ivory on dark surfaces
  },
  accent: {
    terracotta: "#B8522E", // Restrained burnt orange / terracotta
    terracottaHover: "#9D4222",
    terracottaMuted: "rgba(184, 82, 46, 0.12)",
  },
  border: {
    subtle: "#D8D2C5", // Subtle warm grey hairline
    strong: "#B9B1A2",
    dark: "rgba(245, 242, 235, 0.16)",
  },
} as const;

export const typography = {
  fontDisplay: "var(--font-display), Georgia, serif",
  fontSans: "var(--font-sans), system-ui, sans-serif",
  fontMono: "var(--font-mono), monospace",
  scale: {
    hero: "clamp(2.75rem, 6.2vw, 6.25rem)",
    h1: "clamp(2.25rem, 4.5vw, 4.5rem)",
    h2: "clamp(1.75rem, 3vw, 3rem)",
    h3: "clamp(1.25rem, 1.8vw, 1.75rem)",
    bodyLg: "1.125rem",
    body: "1rem",
    label: "0.75rem",
    micro: "0.6875rem",
  },
} as const;

export const spacing = {
  sectionY: "clamp(4.5rem, 9vw, 8.5rem)",
  sectionYCompact: "clamp(3rem, 6vw, 5.5rem)",
  gutterX: "clamp(1.25rem, 4vw, 4rem)",
  maxContainer: "1440px",
  measure: "64ch",
} as const;

export const radii = {
  none: "0px",
  subtle: "2px",
  pill: "9999px",
} as const;

export const borders = {
  hairline: "1px solid var(--border-subtle)",
  strong: "1px solid var(--border-strong)",
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;
