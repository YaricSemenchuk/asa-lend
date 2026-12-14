/**
 * The address visitors see. www.promobile.app is a small Express server in the
 * promobile-asa-land repository: it takes the pages of this app and answers
 * everything else itself — the comparisons, the list of blog posts and the forms.
 */
export const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.promobile.app"
).replace(/\/+$/, "");
