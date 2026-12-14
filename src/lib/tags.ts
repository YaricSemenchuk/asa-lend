/**
 * The tags of www.promobile.app. Nothing here runs by itself: the cookie banner
 * loads a tag once its category is accepted, see components/CookieBanner. They run
 * on the real domain only, so previews, localhost and the Railway address stay out
 * of the reports.
 */
const GTM_ID = "GTM-5KH9546N";

const onSite = () => /(^|\.)promobile\.app$/.test(window.location.hostname);

let loaded = false;

/**
 * Google Tag Manager with GA4 inside it. The container waits for the consent as a
 * whole: the Cookie Policy promises that nothing reaches Google before the choice.
 */
export function loadAnalytics() {
  if (loaded || !onSite()) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  // Google reads a consent command only from an `arguments` object. There are no
  // ad tags on the site, so the ad signals stay off whatever is accepted.
  function gtag(..._command: unknown[]) {
    window.dataLayer!.push(arguments);
  }
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  // Hotjar is still in the container, which the platform shares; the site went
  // without it on 2026-12-14
  window.dataLayer.push({ "gtm.blocklist": ["hjtc"] });
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
}
