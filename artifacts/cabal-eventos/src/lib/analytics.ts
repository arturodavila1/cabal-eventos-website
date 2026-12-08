export const GA_MEASUREMENT_ID = "G-4MDZRR28N7";

export type AnalyticsConsent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let configured = false;
let pendingPageView: string | null = null;

function gtag(...args: unknown[]) {
  window.gtag?.(...args);
}

function consentState(consent: AnalyticsConsent) {
  return { analytics_storage: consent, ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", personalization_storage: "denied" };
}

function removeAnalyticsCookies() {
  const names = document.cookie.split(";").map((cookie) => cookie.trim().split("=")[0]).filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const domains = [window.location.hostname, "." + window.location.hostname];
  names.forEach((name) => {
    document.cookie = name + "=; Max-Age=0; path=/";
    domains.forEach((domain) => { document.cookie = name + "=; Max-Age=0; path=/; domain=" + domain; });
  });
}

function ensureGoogleTagLoaded() {
  if (document.getElementById("cabal-ga4-script")) return;
  const script = document.createElement("script");
  script.id = "cabal-ga4-script";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  document.head.appendChild(script);
}

export function enableAnalytics() {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? function gtagProxy() { window.dataLayer?.push(arguments); };
  ensureGoogleTagLoaded();
  gtag("consent", "default", consentState("granted"));
  if (!configured) {
    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    configured = true;
  }
  gtag("consent", "update", consentState("granted"));
  if (pendingPageView) {
    sendPageView(pendingPageView);
    pendingPageView = null;
  }
}

export function disableAnalytics() {
  if (window.gtag) gtag("consent", "update", consentState("denied"));
  removeAnalyticsCookies();
}

export function trackPageView(pathname: string) {
  if (!configured) {
    pendingPageView = pathname;
    return;
  }
  sendPageView(pathname);
}

function sendPageView(pathname: string) {
  gtag("event", "page_view", { page_path: pathname, page_location: window.location.origin + pathname });
}

export function trackEvent(eventName: "whatsapp_click" | "phone_click" | "email_click" | "generate_lead") {
  gtag("event", eventName, { send_to: GA_MEASUREMENT_ID, transport_type: "beacon" });
}
