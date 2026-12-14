"use client";

import { useEffect } from "react";
import * as CookieConsent from "vanilla-cookieconsent";
import type { Content } from "@/content";
import { loadAnalytics, loadSnitcher } from "@/lib/tags";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "@/styles/cookies.css";

/** Runs on the first choice and on every load with a stored one. */
function loadAccepted() {
  if (CookieConsent.acceptedCategory("analytics")) loadAnalytics();
  if (CookieConsent.acceptedCategory("marketing")) loadSnitcher();
}

/** What a refused category leaves behind in the browser's storage. */
function clearStorage() {
  const refused = [
    ...(CookieConsent.acceptedCategory("analytics") ? [] : ["_hj"]),
    ...(CookieConsent.acceptedCategory("marketing") ? [] : ["radar_"]),
  ];
  for (const storage of [localStorage, sessionStorage]) {
    for (const key of Object.keys(storage)) {
      if (refused.some((prefix) => key.startsWith(prefix))) storage.removeItem(key);
    }
  }
}

/**
 * The cookie banner of AppInstalls: the same library, layout, texts and
 * categories. "Marketing" holds Snitcher here, as the site has no ad tags. The
 * rest of what differs follows the Cookie Policy: the choice lasts 12 months,
 * Global Privacy Control counts as "Reject all", and a withdrawn category is
 * cleared with a reload, so its tags stop at once.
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
        // Google Analytics, Hotjar and our own mark of the first article read
        analytics: {
          autoClear: {
            cookies: [{ name: /^(_ga|_gid|_hj)/ }, { name: "pm_origin_article" }],
            reloadPage: true,
          },
        },
        // Snitcher
        marketing: { autoClear: { cookies: [{ name: /^radar_/ }], reloadPage: true } },
      },

      onFirstConsent: clearStorage,
      onConsent: loadAccepted,
      onChange: () => {
        clearStorage();
        loadAccepted();
      },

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
              sections: (["necessary", "analytics", "marketing"] as const).map((category) => ({
                ...copy[category],
                linkedCategory: category,
              })),
            },
          },
        },
      },
    }).then(() => {
      if (refusedByBrowser && !CookieConsent.validConsent()) CookieConsent.acceptCategory([]);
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
