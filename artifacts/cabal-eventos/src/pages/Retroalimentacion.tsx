import { useEffect } from "react";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const title = "Retroalimentación | CABAL Eventos";
const description = "Cuéntanos cómo viviste tu evento.";
const pageUrl = "https://cabaleventos.mx/retroalimentacion";

export default function Retroalimentacion() {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attribute: "name" | "property", content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, selector.split('"')[1]);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    const setLink = (rel: string, href: string) => {
      let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement("link");
        element.rel = rel;
        document.head.appendChild(element);
      }
      element.href = href;
    };

    setMeta('meta[name="description"]', "name", description);
    setMeta('meta[name="robots"]', "name", "noindex, nofollow");
    setMeta('meta[property="og:title"]', "property", title);
    setMeta('meta[property="og:description"]', "property", description);
    setMeta('meta[property="og:url"]', "property", pageUrl);
    setMeta('meta[name="twitter:title"]', "name", title);
    setMeta('meta[name="twitter:description"]', "name", description);
    setLink("canonical", pageUrl);

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const scriptSrc = "https://tally.so/widgets/embed.js";
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${scriptSrc}"]`);
    if (existing) {
      window.Tally?.loadEmbeds();
    } else {
      const script = document.createElement("script");
      script.src = scriptSrc;
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, []);

  return (
    <iframe
      data-tally-src="https://tally.so/r/GxMvQp"
      title="Retroalimentación CABAL Eventos"
      style={{ width: "100vw", height: "100vh", border: 0, display: "block" }}
    />
  );
}
