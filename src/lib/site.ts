/**
 * The address visitors see. www.promobile.app is a small Express server in the
 * promobile-asa-land repository: it takes the home page and /book-a-demo from
 * this app and answers everything else itself — pricing, the blog, the
 * comparisons, the legal pages and both forms.
 */
export const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.promobile.app"
).replace(/\/+$/, "");
