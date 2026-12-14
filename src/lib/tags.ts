/**
 * The tags of www.promobile.app. Nothing here runs by itself: the cookie banner
 * calls each function once its category is accepted, see components/CookieBanner.
 * They run on the real domain only, so previews, localhost and the Railway
 * address stay out of the reports.
 */
const GTM_ID = "GTM-5KH9546N";

const SNITCHER = `!function(e){"use strict";var t=e&&e.namespace;if(t&&e.profileId&&e.cdn){var i=window[t];if(i&&Array.isArray(i)||(i=window[t]=[]),!i.initialized&&!i._loaded)if(i._loaded)console&&console.warn("[Radar] Duplicate initialization attempted");else{i._loaded=!0;["track","page","identify","company","group","alias","ready","debug","on","off","once","trackClick","trackSubmit","trackLink","trackForm","pageview","screen","reset","register","setAnonymousId","addSourceMiddleware","addIntegrationMiddleware","addDestinationMiddleware","giveCookieConsent","denyCookieConsent"].forEach((function(e){var a;i[e]=(a=e,function(){var e=window[t];if(e.initialized)return e[a].apply(e,arguments);var i=[].slice.call(arguments);return i.unshift(a),e.push(i),e})})),-1===e.apiEndpoint.indexOf("http")&&(e.apiEndpoint="https://"+e.apiEndpoint),i.bootstrap=function(){var t,i=document.createElement("script");i.async=!0,i.type="text/javascript",i.id="radar",i.setAttribute("data-settings",JSON.stringify(e)),i.src=[-1!==(t=e.cdn).indexOf("http")?"":"https://",t,"/releases/latest/radar.min.js"].join("");var a=document.scripts[0];a.parentNode.insertBefore(i,a)},i.bootstrap()}}else"undefined"!=typeof console&&console.error("[Radar] Configuration incomplete")}({
        "apiEndpoint": "radar.snitcher.com",
        "cdn": "cdn.snitcher.com",
        "namespace": "Snitcher",
        "profileId": "sVXcIANnhX"
      });`;

const onSite = () => /(^|\.)promobile\.app$/.test(window.location.hostname);

let analytics = false;
let visitors = false;

/**
 * Google Tag Manager, with GA4 and Hotjar inside it. The container waits for the
 * consent as a whole: Google's consent mode does not hold Hotjar back, and the
 * Cookie Policy promises that nothing reaches Google before the choice.
 */
export function loadAnalytics() {
  if (analytics || !onSite()) return;
  analytics = true;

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
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
}

/** Snitcher Radar, which names the companies that visit the site. */
export function loadSnitcher() {
  if (visitors || !onSite()) return;
  visitors = true;

  const script = document.createElement("script");
  script.text = SNITCHER;
  document.head.append(script);
}
