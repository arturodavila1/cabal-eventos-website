import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";

interface PageWrapperProps {
  children: ReactNode;
}

const pageMetadata = {
  "/": {
    title: "CABAL Eventos | Planeación y Organización de Eventos",
    description: "Planeación, organización, coordinación y producción de eventos sociales y corporativos. Bodas, XV años, graduaciones, congresos y eventos empresariales.",
  },
  "/servicios": {
    title: "Servicios | CABAL Eventos",
    description: "Planeación, organización, coordinación y producción de eventos sociales y corporativos de CABAL Eventos.",
  },
  "/nosotros": {
    title: "Nosotros | CABAL Eventos",
    description: "Conoce a CABAL Eventos y a Verónica Díaz López, responsable de la dirección y coordinación de eventos en Coahuila.",
  },
  "/contacto": {
    title: "Contacto | CABAL Eventos",
    description: "Contacta a CABAL Eventos para comenzar la planeación, organización, coordinación y producción de tu próximo evento.",
  },
  "/aviso-de-privacidad": {
    title: "Aviso de Privacidad | CABAL Eventos",
    description: "Aviso de privacidad de CABAL Eventos.",
  },
  "/terminos-y-condiciones": {
    title: "Términos y Condiciones | CABAL Eventos",
    description: "Términos y condiciones de uso del sitio web de CABAL Eventos.",
  },
} as const;

const defaultMetadata = {
  title: "CABAL Eventos",
  description: "Planeación, organización, coordinación y producción de eventos sociales y corporativos.",
};

export function PageWrapper({ children }: PageWrapperProps) {
  const [location] = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[location as keyof typeof pageMetadata] ?? defaultMetadata;
    const pageUrl = new URL(location || "/", window.location.origin).href;
    const imageUrl = new URL(`${import.meta.env.BASE_URL}cabal-og.svg`, window.location.origin).href;

    document.title = metadata.title;

    const setMeta = (selector: string, attribute: "name" | "property", content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, selector.includes("property=") ? selector.split('"')[1] : selector.split('"')[1]);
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

    setMeta('meta[name="description"]', "name", metadata.description);
    setMeta('meta[property="og:title"]', "property", metadata.title);
    setMeta('meta[property="og:description"]', "property", metadata.description);
    setMeta('meta[property="og:url"]', "property", pageUrl);
    setMeta('meta[property="og:image"]', "property", imageUrl);
    setMeta('meta[name="twitter:title"]', "name", metadata.title);
    setMeta('meta[name="twitter:description"]', "name", metadata.description);
    setMeta('meta[name="twitter:image"]', "name", imageUrl);
    setLink("canonical", pageUrl);
  }, [location]);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main className="flex-1 w-full pt-[72px] md:pt-[88px] flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
