/**
 * Events for Google Tag Manager, the same ones the rest of www.promobile.app
 * sends. Event and parameter names follow the analyst's spec word for word, so
 * do not rename them without changing the tags in the container.
 *
 * Without consent to analytics nothing is recorded, not even for later: the
 * container would send whatever had piled up before the choice.
 */
import { acceptedCategory } from "vanilla-cookieconsent";

declare global {
  interface Window {
    dataLayer?: object[];
  }
}

export type CtaName = "book_demo" | "demo_request" | "login";
export type CtaLocation = "header" | "hero" | "cta_banner" | "pricing" | "article";

const FORM_ID = "demo_request";

/**
 * Every event sends all of its own parameters, an empty string included: GTM
 * keeps the last value of a key between pushes.
 */
function push(event: Record<string, string>) {
  if (!acceptedCategory("analytics")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

const ORIGIN_COOKIE = "pm_origin_article";

/** The blog article a visit's first button click came from. */
function originArticle() {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${ORIGIN_COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

/** The address of the article on screen, or "" on any other page. */
function currentArticle() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return /^\/blog\/[^/]+$/.test(path) ? path : "";
}

/** The first article wins; the platform on its own subdomain reads the cookie too. */
function rememberArticle(article: string) {
  if (!article || originArticle() || !acceptedCategory("analytics")) return;
  const { hostname, protocol } = window.location;
  const shared = /(^|\.)promobile\.app$/.test(hostname);
  document.cookie = [
    `${ORIGIN_COOKIE}=${encodeURIComponent(article)}`,
    "path=/",
    "samesite=lax",
    ...(shared ? ["domain=.promobile.app"] : []),
    ...(protocol === "https:" ? ["secure"] : []),
  ].join("; ");
}

export function trackCta(name: CtaName, location: CtaLocation) {
  const article = currentArticle();
  rememberArticle(article);
  push({
    event: "cta_click",
    cta_name: name,
    cta_location: location,
    article_id: article,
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
