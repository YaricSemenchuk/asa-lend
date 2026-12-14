/**
 * The frame around the blog, in English like the posts themselves. The posts
 * come from the CMS, see lib/posts.ts.
 */
export const blog = {
  meta: {
    title: "Blog — Promobile",
    description:
      "Mobile growth insights from the Promobile team — ASO, Apple Search Ads, audits, and competitor research for apps that want to scale.",
  },
  title: "Blog",
  lede: "Notes on Apple Ads, automation and ROAS.",
  filterLabel: "Topics",
  empty: "Nothing here yet — check back soon.",
  timeToRead: "Time to read",
  published: "Published",
  breadcrumbLabel: "Breadcrumb",
  contents: "On this page",
  /** The closing call as the blog frames word it; other pages follow the terms. */
  cta: {
    lede: "Free during the trial, then $149 a month plus 2% of ad spend. No minimums, no seat fees.",
    secondary: "Start for free",
  },
  /** The footer's link to /legal/terms, also in the words of the frames. */
  terms: "Terms of Service",
};

/**
 * What the design has for a post and the CMS does not, by slug; every part wins
 * over the CMS. A post without an entry shows its CMS cover, title and day.
 */
export const edits: Record<
  string,
  {
    /** Drawn covers: for the list, for the article and for phones. */
    cover?: { card: string; post: string; phone: string; alt: string };
    /** The words on the card in the list; the article keeps its own. */
    card?: { title: string; excerpt: string };
    /** The day on the page, YYYY-MM-DD. */
    date?: string;
    /** Dots instead of the numbers the CMS gives its lists. */
    bullets?: boolean;
  }
> = {
  "apple-ads-automation": {
    cover: {
      card: "/img/blog/apple-ads-automation-card.webp",
      post: "/img/blog/apple-ads-automation-post.webp",
      phone: "/img/blog/apple-ads-automation-phone.webp",
      alt: "A rule that lowers the bid by 10% once CPA has been above $4.00 for three days, and a chart where CPA goes down after it fires.",
    },
    card: {
      title: "How teams automate Apple Ads with rules",
      excerpt:
        "A short overview of how rules, bids and revenue tracking work together, so campaigns keep running while you focus on the product.",
    },
    date: "2026-12-04",
    bullets: true,
  },
};

/** Headings too long for the list next to the article, and what it shows instead. */
export const shortHeadings: Record<string, string> = {
  "What is Apple Ads automation?": "What it is",
  "Native automation, rules, and AI control solve different problems": "Rules vs native vs AI",
  "When is campaign automation worth the effort?": "When it pays off",
  "What can you automate in Apple Ads?": "What to automate",
  "How a reliable automation rule works": "Anatomy of a rule",
  "Choose the business event before you automate": "Pick the event",
  "Check the data before it can trigger an action": "Check the data",
  "Validate the campaign before automating it": "Validate first",
};
