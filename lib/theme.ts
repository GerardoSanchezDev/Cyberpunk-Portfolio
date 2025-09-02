export const portfolioTheme = {
  colors: {
    primary: "orange-500",
    primaryHover: "orange-400",
    background: "black",
    surface: "neutral-900",
    surfaceSecondary: "neutral-800",
    border: "neutral-700",
    text: {
      primary: "white",
      secondary: "neutral-400",
      muted: "neutral-500",
    },
    accent: "orange-500",
    status: "green-500",
  },
  fonts: {
    mono: "font-mono",
    size: {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
    },
  },
  spacing: {
    section: "p-6",
    card: "p-4",
    gap: "gap-4",
  },
  animation: {
    pulse: "animate-pulse",
    glow: "animate-pulse",
  },
} as const

export const seoConfig = {
  title: "Gerardo Sanchez - Full Stack Developer",
  description:
    "Cyberpunk-inspired portfolio of Gerardo Sanchez, a full-stack developer specializing in React, Next.js, and modern web technologies.",
  keywords: "full stack developer, react, nextjs, typescript, portfolio, web development",
  author: "Gerardo Sanchez",
  url: "https://gerardo-sanchez.dev",
}
