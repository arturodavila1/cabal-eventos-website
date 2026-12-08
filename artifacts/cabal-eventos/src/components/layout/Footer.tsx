import { Link } from "wouter";
import logoWordmark from "@/assets/images/logo-wordmark.png";
import { useAnalyticsConsent } from "@/components/analytics/AnalyticsConsent";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const { openPreferences } = useAnalyticsConsent();

  return (
    <footer className="bg-[#151515] text-[#F9F6F0] py-16 md:py-24" data-testid="section-footer">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          
          <div className="md:col-span-4 flex flex-col items-start">
            <img
              src={logoWordmark}
              alt="CABAL Eventos"
              className="h-8 mb-6 object-contain filter invert opacity-90"
              width={441}
              height={76}
            />
            <p className="text-[#A3A3A3] text-sm md:text-base font-serif max-w-xs mb-8">
              Planeación, organización, coordinación y producción de eventos sociales y corporativos.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col md:items-center">
            <h2 className="text-xs uppercase tracking-widest font-bold mb-6 text-[#C5A880]">Contacto</h2>
            <address className="not-italic text-sm text-[#A3A3A3] space-y-3 flex flex-col md:items-center text-left md:text-center">
              <p>CABAL Eventos<br/>Calle Matías Ramos #560<br/>C.P. 25718, Monclova, Coahuila, México</p>
              <a href="tel:+528662809690" onClick={() => trackEvent("phone_click")} className="hover:text-white transition-colors block">866 280 9690</a>
              <a href="mailto:contacto@cabaleventos.mx" onClick={() => trackEvent("email_click")} className="hover:text-white transition-colors block">contacto@cabaleventos.mx</a>
              <p>cabaleventos.mx</p>
            </address>
          </div>

          <div className="md:col-span-4 flex flex-col md:items-end">
            <h2 className="text-xs uppercase tracking-widest font-bold mb-6 text-[#C5A880]">Navegación</h2>
            <ul className="space-y-3 text-sm text-[#A3A3A3] flex flex-col md:items-end text-left md:text-right">
              <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/servicios" className="hover:text-white transition-colors">Servicios</Link></li>
              <li><Link href="/nosotros" className="hover:text-white transition-colors">Nosotros</Link></li>
              <li><Link href="/contacto" className="hover:text-white transition-colors">Contacto</Link></li>
            </ul>
            
            <div className="mt-8 flex gap-6">
              <a href="https://www.instagram.com/cabal.eventos/" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-white transition-colors text-sm uppercase tracking-wider">
                Instagram
              </a>
              <a href="https://www.facebook.com/cabaleventos.mx" target="_blank" rel="noopener noreferrer" className="text-[#A3A3A3] hover:text-white transition-colors text-sm uppercase tracking-wider">
                Facebook
              </a>
            </div>
          </div>
          
        </div>
        
        <div className="mt-16 md:mt-24 pt-8 border-t border-[#333333] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#A3A3A3] text-xs">
            © 2026 CABAL Eventos. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 text-xs text-[#A3A3A3]">
            <Link href="/aviso-de-privacidad" className="hover:text-white transition-colors">Aviso de Privacidad</Link>
            <span>|</span>
            <Link href="/terminos-y-condiciones" className="hover:text-white transition-colors">Términos y Condiciones</Link>
            <span>|</span>
            <button type="button" onClick={openPreferences} className="hover:text-white transition-colors">Preferencias de medición</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
