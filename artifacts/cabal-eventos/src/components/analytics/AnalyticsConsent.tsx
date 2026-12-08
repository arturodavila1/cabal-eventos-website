import { Button } from "@/components/ui/button";
import { disableAnalytics, enableAnalytics, trackEvent, trackPageView, type AnalyticsConsent } from "@/lib/analytics";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";

const CONSENT_KEY = "cabal-analytics-consent";
const AnalyticsConsentContext = createContext<{ consent: AnalyticsConsent | null; openPreferences: () => void } | null>(null);

function getStoredConsent(): AnalyticsConsent | null {
  const value = window.localStorage.getItem(CONSENT_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function AnalyticsConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<AnalyticsConsent | null>(() => getStoredConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    if (consent === "granted") enableAnalytics();
    if (consent === "denied") disableAnalytics();
  }, [consent]);

  const updateConsent = (value: AnalyticsConsent) => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
    setPreferencesOpen(false);
  };
  const contextValue = useMemo(() => ({ consent, openPreferences: () => setPreferencesOpen(true) }), [consent]);

  return (
    <AnalyticsConsentContext.Provider value={contextValue}>
      {children}
      {(consent === null || preferencesOpen) && (
        <section aria-label="Preferencias de medición" className="fixed inset-x-4 bottom-4 z-[100] ml-auto max-w-md border border-[#C5A880]/60 bg-[#151515] p-5 text-[#F9F6F0] shadow-xl md:right-6 md:left-auto">
          <p className="font-serif text-lg">Medición del sitio</p>
          <p className="mt-2 text-sm leading-relaxed text-[#D8D1C5]">Con tu autorización usamos Google Analytics para comprender el uso del sitio. No enviamos datos de contacto ni usamos personalización publicitaria.</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button type="button" variant="outline" onClick={() => updateConsent("granted")} className="flex-1 rounded-none border-[#C5A880] bg-transparent text-[#F9F6F0] hover:bg-[#C5A880] hover:text-[#151515]">Aceptar</Button>
            <Button type="button" variant="outline" onClick={() => updateConsent("denied")} className="flex-1 rounded-none border-[#C5A880] bg-transparent text-[#F9F6F0] hover:bg-[#C5A880] hover:text-[#151515]">Rechazar</Button>
          </div>
        </section>
      )}
    </AnalyticsConsentContext.Provider>
  );
}

export function useAnalyticsConsent() {
  const context = useContext(AnalyticsConsentContext);
  if (!context) throw new Error("useAnalyticsConsent must be used within AnalyticsConsentProvider");
  return context;
}

export function AnalyticsTracker() {
  const [location] = useLocation();
  const { consent } = useAnalyticsConsent();
  useEffect(() => {
    if (consent === "granted") trackPageView(location.split("?")[0].split("#")[0]);
  }, [consent, location]);
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (consent !== "granted") return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      const href = link?.getAttribute("href")?.toLowerCase() ?? "";
      if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) trackEvent("whatsapp_click");
      else if (href.startsWith("tel:")) trackEvent("phone_click");
      else if (href.startsWith("mailto:")) trackEvent("email_click");
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [consent]);
  return null;
}
