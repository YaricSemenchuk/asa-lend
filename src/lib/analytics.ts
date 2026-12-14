/**
 * Events for Google Tag Manager, the same ones the rest of www.promobile.app
 * sends. Event and parameter names follow the analyst's spec word for word, so
 * do not rename them without changing the tags in the container.
 */

declare global {
  interface Window {
    dataLayer?: object[];
  }
}

export type CtaName = "book_demo" | "demo_request" | "login";
export type CtaLocation = "header" | "hero" | "cta_banner";

const FORM_ID = "demo_request";

/**
 * Every event sends all of its own parameters, an empty string included: GTM
 * keeps the last value of a key between pushes.
 */
function push(event: Record<string, string>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

/** The blog article a visit's first button click came from; the blog sets the cookie. */
function originArticle() {
  const match = document.cookie.match(/(?:^|;\s*)pm_origin_article=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : "";
}

export function trackCta(name: CtaName, location: CtaLocation) {
  push({
    event: "cta_click",
    cta_name: name,
    cta_location: location,
    article_id: "",
    origin_article_id: originArticle(),
  });
}

/** The first touch of the demo form on this visit to the page. */
export function trackDemoFormStart() {
  push({ event: "demo_form_start", form_id: FORM_ID, origin_article_id: originArticle() });
}

/** Sent once the server has accepted the request, never on the click itself. */
export function trackLead() {
  push({ event: "generate_lead", form_id: FORM_ID, origin_article_id: originArticle() });
}
