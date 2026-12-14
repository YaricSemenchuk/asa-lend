/**
 * The /pricing page, in English like the legal texts. `[label](href)` links and
 * line breaks are honoured in the answers, links in the names of the rows too; `#sales` opens the sales form.
 */

/** A tick, a dash, or the value in words. */
export type Cell = boolean | string;

/** The feature, its grey second line ("" for none), Standard, Enterprise. */
export type Row = [title: string, sub: string, standard: Cell, enterprise: Cell];

const groups: { title: string; rows: Row[] }[] = [
  {
    title: "Campaign setup",
    rows: [
      ["Keyword-level structures", "SKAC, SKAG and Standard", true, true],
      [
        "Automatic split by country",
        "One launch, one campaign per country, or one campaign for all",
        true,
        true,
      ],
      ["Custom Product Page tests", "Split and Rotation tests", true, true],
      ["Bulk actions", "Across countries and apps", true, true],
      ["Campaign setup and migration", "", "Kickoff call", "Done with your team"],
    ],
  },
  {
    title: "Automation",
    rows: [
      ["Rule templates", "Bids, keywords, budget, alerts", true, true],
      ["Custom IF/THEN rules", "", true, true],
      ["Rule actions", "", "Bids, budgets, keywords", "Bids, budgets, keywords"],
      ["Rule scope", "", "Campaigns, ad groups, keywords", "Campaigns, ad groups, keywords"],
      [
        "Rule schedule",
        "",
        "Every 15 min, hourly, daily, weekly",
        "Every 15 min, hourly, daily, weekly",
      ],
      ["Dry-run", "Replay a rule on the last 7 days", true, true],
      ["Guardrails", "Bid limits, a daily rule action limit, cooldown and a conflict check", true, true],
      ["Alerts", "", "Email, Slack, custom webhooks", "Email, Slack, custom webhooks"],
      ["Activity log", "Every action with Ok or Failed status", true, true],
    ],
  },
  {
    title: "Bidding",
    rows: [
      ["Manual bid and Maximize Conversions", "", true, true],
      ["Ramp-Up", "For campaigns with no history", true, true],
      ["Bidding to a target", "tCPA, tROAS", true, true],
    ],
  },
  {
    title: "Revenue and cohorts",
    rows: [
      [
        "Revenue sources",
        "Subscription platforms, App Store Connect, MMPs, Custom S2S",
        true,
        true,
      ],
      ["MMP required", "", "No", "No"],
      ["Cohort window", "Refunds subtracted", "Up to D370", "Up to D370"],
      ["Custom revenue integrations", "", true, true],
    ],
  },
  {
    title: "Data",
    rows: [
      ["Campaign metrics refresh", "", true, true],
      ["Ad groups, keywords, search terms, ads", "", "Every 6 hours", "Every 6 hours"],
      ["History on connection", "Older periods on demand", true, true],
      ["Number of apps", "", "Unlimited", "Unlimited"],
      ["Data exports", "", true, true],
    ],
  },
  {
    title: "Keywords and market data",
    rows: [
      [
        "Keyword suggestions",
        "Search hints and your search terms, with popularity",
        true,
        true,
      ],
      ["Organic data next to the bid", "Rank, top 5 apps, etc", true, true],
      [
        "App Insights",
        "Tracked keywords, ratings, reviews, difficulty",
        "Included",
        "Included",
      ],
      ["Impression share", "Per query and country, top slot and both slots, daily", true, true],
      ["Competitor position", "Your place among apps per query", true, true],
    ],
  },
  {
    title: "Team and access",
    rows: [
      ["Seats", "", "Unlimited", "Unlimited"],
      ["Roles with app-level access controls", "", true, true],
      ["SSO (SAML)", "", false, true],
    ],
  },
  {
    title: "AI",
    rows: [
      ["MCP-compatible assistant", "", true, true],
    ],
  },
  {
    title: "Service and support",
    rows: [
      ["Kickoff call", "", true, true],
      ["Support channel", "", true, true],
      ["Dedicated account manager", "", true, true],
      ["Team onboarding and training", "", false, true],
      ["Uptime SLA", "Monthly availability target agreed in the Enterprise Order", false, true],
    ],
  },
  {
    title: "Billing",
    rows: [
      ["Price", "", "$149/mo + 2% of spend", "Custom"],
      ["Payment", "", "Card and Invoice", "Card and Invoice"],
      ["[Standard DPA](/legal/dpa)", "", true, true],
      ["Custom contract terms and security review", "", false, true],
      ["Trial availability", "", "By arrangement", "By arrangement"],
    ],
  },
];

export const pricing = {
  meta: {
    title: "Promobile pricing — Apple Ads management",
    description: "$149 a month + 2% of Apple Ads spend. All features included.",
  },
  hero: {
    /** The line break is the design's, for wide screens. */
    title: "Apple Ads management\nat any spend",
    lede: "Full access to every feature",
  },
  showMore: "Show more",
  standard: {
    name: "Standard",
    tagline: "For growing apps",
    yearly: "Yearly",
    badge: "Save $298",
    price: {
      yearly: {
        amount: "$1,490",
        note: "per year, plus 2% of the Apple Ads spend within the access you grant while connected on a paid plan",
      },
      monthly: {
        amount: "$149",
        note: "per month, plus 2% of the Apple Ads spend within the access you grant while connected on a paid plan",
      },
    },
    cta: "Book a demo",
    includedTitle: "What's included:",
    included: [
      { icon: "globe", text: "Campaign management: setup across countries and bulk editing across apps" },
      { icon: "panel", text: "Custom Product Page testing: split testing and rotation" },
      { icon: "fork", text: "Rules: ready-made templates and custom IF/THEN logic" },
      { icon: "shield", text: "Automation controls: dry runs, bid limits and spending guardrails" },
      { icon: "hammer", text: "Bidding: Maximize Conversions and Ramp-Up" },
      { icon: "chart", text: "Revenue analytics: cohorts through day 370" },
      {
        icon: "link",
        text: "Revenue integrations: subscription platforms, App Store Connect, MMPs and custom S2S integrations",
      },
      { icon: "search", text: "App insights: keyword research and clustering, app ratings and reviews" },
      { icon: "people", text: "Team access: unlimited apps and seats, flexible access controls" },
      { icon: "sparkles", text: "AI Agent Access" },
      { icon: "percent", text: "tCPA and tROAS bidding" },
    ],
  },
  enterprise: {
    name: "Enterprise",
    tagline: "For teams scaling with confidence",
    price: { amount: "Custom", note: "Custom percentage of ad spend" },
    cta: "Talk to sales",
    includedTitle: "Everything in Standard, plus:",
    included: [
      { icon: "person", text: "Dedicated manager, priority support" },
      { icon: "file", text: "Contract terms: annual contract, invoicing, custom terms and security review" },
      { icon: "key", text: "Access and reliability: SAML SSO and uptime SLA" },
      { icon: "book", text: "Team onboarding: rule migration, campaign setup and training" },
      { icon: "copy", text: "Rule templates built for your portfolio" },
      { icon: "download", text: "Custom revenue integrations and data exports" },
    ],
  },
  table: {
    title: "Everything in each plan",
    lede: "Both plans include every product feature.\nEnterprise adds commercial terms, service and security",
    feature: "Feature",
    yes: "Included",
    no: "Not included",
    /** Under the plan's name in the head of the table. */
    notes: {
      monthly: "$149/mo + 2% of spend",
      yearly: "$1,490 per year + 2% of ad spend",
      enterprise: "Custom pricing",
    },
    /** Takes the place of the Price row while the switch is on Yearly. */
    yearlyPrice: ["Annual billing", "", "$1,490/yr + 2% of spend", "Custom"] as Row,
    groups,
  },
  banner: {
    title: "Get custom pricing\nfor your app portfolio",
    cta: "Talk to sales",
  },
  sales: {
    title: "Schedule a call with us",
    consent: "By submitting, you agree we’ll use your details to reply. See our",
    privacy: "Privacy Policy",
    doneTitle: "Thank you\nfor contacting sales",
    doneBody: "We’ll reach out within 1 business day to pick a time that works for you",
  },
  faq: {
    title: "Pricing questions",
    items: [
      {
        q: "How is Promobile priced?",
        a: "The Standard plan is $149/month or $1,490/year, plus 2% of the Apple Ads spend within the access you grant while connected on a paid plan. Apple bills your ad spend separately.",
      },
      {
        q: "How is the 2% fee calculated?",
        a: "We charge 2% on all Apple Ads spend in the accounts and campaign groups we can access while connected on a paid plan. That includes manually managed campaigns and connections with read-only access. Apple bills your ad spend separately.",
      },
      {
        q: "When does Enterprise make sense?",
        a: "When your monthly Apple Ads spend is high (around $10,000 or more), you manage multiple apps or client accounts, or you need an annual contract, invoicing, an SLA or SSO.\n[Talk to sales about volume-based pricing.](#sales)",
      },
      {
        q: "Is there a free trial?",
        a: "Trial availability and duration are set by Promobile. [Contact us to request a trial.](#sales)",
      },
      {
        q: "Will my price go up?",
        a: "Your agreed base fee and usage fee percentage stay the same while you continue paying for the same subscription. If the subscription ends and you sign up again, the rates available then apply.",
      },
      {
        q: "Is an MMP required?",
        a: "No. Subscription platforms and App Store Connect provide revenue data directly.\nAn MMP works as well.",
      },
      {
        q: "How many people and apps can I add?",
        a: "There is no seat limit and no app limit. Roles with app-level access controls let agencies keep client accounts separate.",
      },
      {
        q: "Can I cancel my subscription?",
        a: "You can cancel a monthly subscription at any time and keep access until the end of the paid period. See our [Refund Policy](/legal/refunds) for annual refunds and early termination.",
      },
    ],
  },
};
