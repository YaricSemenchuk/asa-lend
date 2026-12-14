/**
 * Every outbound destination in one place. Swap these once the real
 * booking page and wait-list backend are decided; nothing else changes.
 */
export const links = {
  /** Cal.com / Calendly booking page. */
  bookDemo: process.env.NEXT_PUBLIC_DEMO_URL ?? "#demo",
  /** Live demo account — the FAQ leans on this, so it wants a real URL. */
  demoAccount: process.env.NEXT_PUBLIC_DEMO_ACCOUNT_URL ?? "#demo",
  /** Sign-in page of the platform. Override it to point a preview at staging. */
  logIn: process.env.NEXT_PUBLIC_LOGIN_URL || "https://ads.promobile.app/login",

  pricing: "/pricing",
  blog: "/blog",
  compare: "/compare",
  privacy: "/privacy",
  terms: "/terms",
  refunds: "/refunds",
  cookies: "/cookies",

  email: "mailto:hello@promobile.app",
  careers: "https://www.linkedin.com/company/promobile-app/jobs/",
  linkedin: "https://www.linkedin.com/company/promobile-app/",
  instagram: "https://www.instagram.com/promobile_app/",
  facebook: "https://www.facebook.com/people/Promobile/61586759322881/",
} as const;

/**
 * What "Copy connection prompt" puts on the clipboard. The design marks this
 * address as a placeholder, so it has to be confirmed before launch.
 */
export const mcpUrl = process.env.NEXT_PUBLIC_MCP_URL ?? "https://mcp.promobile.app/mcp";

/** Product capture for the hero. Unset -> the coded walkthrough plays instead. */
export const heroLoop = {
  mp4: process.env.NEXT_PUBLIC_HERO_LOOP_MP4 ?? null,
  webm: process.env.NEXT_PUBLIC_HERO_LOOP_WEBM ?? null,
  poster: process.env.NEXT_PUBLIC_HERO_LOOP_POSTER ?? null,
} as const;
