import { Link, useLocation } from "wouter";
import { trackEvent } from "@/lib/analytics";
import logoWordmark from "@/assets/images/logo-wordmark.png";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/servicios", label: "Servicios" },
    { href: "/nosotros", label: "Nosotros" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled || mobileMenuOpen
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="z-50" data-testid="link-home-logo">
          <img
            src={logoWordmark}
            alt="CABAL Eventos"
            className="h-6 md:h-8 w-auto object-contain"
            width={441}
            height={76}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-medium uppercase tracking-widest hover:text-accent transition-colors",
                    location === link.href ? "text-foreground" : "text-muted-foreground"
                  )}
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contacto" data-testid="link-nav-hablemos">
            <Button variant="default" size="sm" className="rounded-none">
              Hablemos
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-[70] text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-[60] flex min-h-dvh flex-col justify-between overflow-y-auto border-t border-border bg-[hsl(var(--background))] px-6 pb-10 pt-28 shadow-xl md:hidden animate-in fade-in slide-in-from-top-4"
            role="dialog"
            aria-label="Menú principal"
          >
            <ul className="flex flex-col gap-2 text-center">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block py-3 text-2xl font-serif tracking-wide text-foreground transition-colors hover:text-accent",
                      location === link.href ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-3 border-t border-border/70 pt-3">
                <Link href="/contacto">
                  <span className="block py-3 text-2xl font-serif tracking-wide text-foreground transition-colors hover:text-accent">
                    Contacto
                  </span>
                </Link>
              </li>
            </ul>
            
            <div className="text-center text-sm text-muted-foreground pb-8">
              <p>CABAL Eventos</p>
              <a href="mailto:contacto@cabaleventos.mx" onClick={() => trackEvent("email_click")} className="block mt-2">contacto@cabaleventos.mx</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
