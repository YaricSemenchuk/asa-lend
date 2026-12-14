"use client";

import { useEffect } from "react";
import * as CookieConsent from "vanilla-cookieconsent";
import type { Content } from "@/content";
import { loadAnalytics } from "@/lib/tags";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "@/styles/cookies.css";

/** Google Analytics; the Hotjar ones are of earlier visits and of the platform. */
const ANALYTICS_COOKIES = /^(_ga|_gid|_hj)/;

/** Runs on the first choice and on every load with a stored one. */
function loadAccepted() {
  if (CookieConsent.acceptedCategory("analytics")) loadAnalytics();
}

function clearLeftovers() {
  // Google Analytics writes its cookie once more while the page reloads after a
  // withdrawal, so a refusal clears it on the next load as well
  if (CookieConsent.validConsent() && !CookieConsent.acceptedCategory("analytics")) {
    CookieConsent.eraseCookies(ANALYTICS_COOKIES);
  }

  // Snitcher and Hotjar: the site went without them on 2026-12-14
  CookieConsent.eraseCookies(/^radar_/);
  for (const storage of [localStorage, sessionStorage]) {
    for (const key of Object.keys(storage)) {
      if (/^(radar_|_hj)/.test(key)) storage.removeItem(key);
    }
  }
}

/**
 * The cookie banner of AppInstalls: the same library, layout and texts. There is
 * no "Marketing" category, as the site has no such tags. When one comes, add the
 * category together with `revision: 1`, so that everybody is asked again. The rest
 * of what differs follows the Cookie Policy: the choice lasts 12 months, Global
 * Privacy Control counts as "Reject all", and a withdrawn category is cleared with
 * a reload, so its tags stop at once.
 */
export function CookieBanner({ copy, locale }: { copy: Content["cookies"]; locale: string }) {
  useEffect(() => {
    const refusedByBrowser =
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

    CookieConsent.run({
      autoShow: !refusedByBrowser,
      cookie: { expiresAfterDays: 365 },

      guiOptions: {
        consentModal: { layout: "bar inline", position: "bottom", equalWeightButtons: true },
        preferencesModal: { layout: "box" },
      },

      categories: {
        necessary: { enabled: true, readOnly: true },
        // pm_origin_article is our own mark of the first article read
        analytics: {
          autoClear: {
            cookies: [{ name: ANALYTICS_COOKIES }, { name: "pm_origin_article" }],
            reloadPage: true,
          },
        },
      },

      onConsent: loadAccepted,
      onChange: loadAccepted,

      language: {
        default: locale,
        translations: {
          [locale]: {
            consentModal: {
              title: copy.title,
              description: copy.description,
              acceptAllBtn: copy.acceptAll,
              acceptNecessaryBtn: copy.rejectAll,
              showPreferencesBtn: copy.manage,
            },
            preferencesModal: {
              title: copy.preferences,
              acceptAllBtn: copy.acceptAll,
              acceptNecessaryBtn: copy.rejectAll,
              savePreferencesBtn: copy.save,
              closeIconLabel: copy.close,
              sections: (["necessary", "analytics"] as const).map((category) => ({
                ...copy[category],
                linkedCategory: category,
              })),
            },
          },
        },
      },
    }).then(() => {
      if (refusedByBrowser && !CookieConsent.validConsent()) CookieConsent.acceptCategory([]);
      clearLeftovers();
    });
  }, [copy, locale]);

  return null;
}

/** "Cookie settings" in the footer: changes or withdraws the choice. */
export function CookieSettings({ children }: { children: string }) {
  return (
    <button type="button" onClick={() => CookieConsent.showPreferences()}>
      {children}
    </button>
  );
}
