/** Production base URL: canonical links, OpenGraph, JSON-LD, sitemap. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://indiansolar.streamerosai.com";

export const SITE_NAME = "Surya Ghar Guide";

/** The author's portfolio. Links to it are deliberate and few. */
export const PORTFOLIO_URL = "https://yk.streamerosai.com";

export const SITE_DESCRIPTION =
  "An independent guide to the PM Surya Ghar rooftop solar subsidy: what you get per kW, how to apply, how to check your status, and a calculator to test a vendor's quote. Every number links to its source.";

/** Search-engine verification codes. Empty strings are omitted from the page. */
export const VERIFICATION = { google: "OG5PRiRPw3I5jB5p-G7nDzf_mlxdiZzrpLaFYCZ0p1M", bing: "" };

/** GA4 measurement ID and Clarity project ID. Both were made new on 25 Dec 2026 for
 *  indiansolar.streamerosai.com (the old stream G-9F1T1EQZBH was deleted that day); empty means the tag is not emitted. */
export const GA_ID = "G-2FF39LDMQT";
export const CLARITY_ID = "zyi6aru22e";

/**
 * Languages Google is asked to index. The others stay live for visitors (language switcher) but carry
 * noindex and are left out of the sitemap and hreflang until a native reader has approved them.
 * To promote a language, add its code here, e.g. ["en", "hi"], rebuild and push.
 */
export const INDEXED_LANGS: readonly string[] = ["en", "hi", "mr", "gu", "bn", "ta", "te", "kn", "ml", "pa", "or", "as", "ur"]; // hi/mr/gu promoted 10 Nov 2026 at the owner's request; the other nine on 13 Nov 2026 after the owner confirmed with native readers that the translations are good

/**
 * Core-update recovery (owner, 23 Dec 2026). Google indexed 8 of 172 sitemap pages after the November 2026 core update; 156 of the 172
 * were translations of the same 13 pages. Until the site recovers, Google is asked to index English plus only the translated pages
 * that earned impressions (Search Console, 28 days to 28 Nov 2026). Every other translated page stays live, keeps its language
 * switcher link and stays open to Bing, but carries <meta name="googlebot" content="noindex"> and is left out of the sitemap and
 * hreflang. To bring a page back, add "lang:pageKey" here; to bring every language back, set GOOGLE_CORE_ONLY to false.
 */
export const GOOGLE_CORE_ONLY = true;
export const GOOGLE_KEPT_TRANSLATIONS: readonly string[] = ["mr:subsidy", "gu:vendor", "hi:subsidy", "kn:scheme", "ml:scheme", "ta:home", "gu:subsidy"];

export const CONTACT_EMAIL = "contact@streamerosai.com";

/** Shared Cloudflare worker that stores leads; it allow-lists the origin. */
export const CONCIERGE_URL = process.env.NEXT_PUBLIC_CONCIERGE_URL ?? "";

/**
 * Google AdSense. Every ad space on the site is an <AdSlot slot="..."/>.
 *   "preview": draws a labelled, dashed placeholder where each ad will go (current setting, to review the layout)
 *   "live":    loads AdSense and fills the slots; needs ADSENSE_CLIENT and, per slot, an ad unit id in AD_UNITS
 *   "off":     renders nothing visible (the slot names stay in the markup as data-ad-slot)
 * AdSense also needs public/ads.txt with your publisher line once the account is approved.
 */
export const AD_MODE: "preview" | "live" | "off" = "off"; // off until AdSense approves the site; then "live" with AD_UNITS filled in
export const ADSENSE_CLIENT = ""; // "ca-pub-XXXXXXXXXXXXXXXX"
export const AD_UNITS: Record<string, string> = {}; // slot name -> AdSense ad unit id (data-ad-slot)

/**
 * Languages AdSense supports, from Google's list at https://support.google.com/adsense/answer/9727 (checked 2026-11-19).
 * An explicit allow-list: a page whose language is not here never gets the AdSense script or an ad slot, whatever
 * AD_MODE says. Of this site's 13 languages, Odia ("or") and Assamese ("as") are not on Google's list, so their pages
 * stay ad-free (they remain indexed: they are real translations). scripts/verify-ad-langs.mjs fails the build if a
 * built page in any other language contains ad code. Add a code only after Google lists the language.
 */
export const ADSENSE_LANGS: readonly string[] = ["en", "hi", "mr", "gu", "bn", "ta", "te", "kn", "ml", "pa", "ur"];

/** True only for languages on the allow-list above. Every ad code path checks this. */
export function adsAllowed(lang: string): boolean {
  return ADSENSE_LANGS.includes(lang);
}
