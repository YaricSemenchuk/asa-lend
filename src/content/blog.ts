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
};

/**
 * Covers drawn for the site, by the post's slug: one for the list, one for the
 * article and one for phones. Any other post shows the cover set in the CMS.
 */
export const covers: Record<
  string,
  { card: string; post: string; phone: string; alt: string }
> = {
  "apple-ads-automation": {
    card: "/img/blog/apple-ads-automation-card.webp",
    post: "/img/blog/apple-ads-automation-post.webp",
    phone: "/img/blog/apple-ads-automation-phone.webp",
    alt: "A rule that lowers the bid by 10% once CPA has been above $4.00 for three days, and a chart where CPA goes down after it fires.",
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
