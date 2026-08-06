import { Link, useLocation } from "wouter";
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
  }, [location]);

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
          className="md:hidden z-50 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-background pt-24 px-6 pb-6 flex flex-col justify-between md:hidden animate-in fade-in slide-in-from-top-4">
            <ul className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "text-2xl font-serif tracking-wide hover:text-accent transition-colors",
                      location === link.href ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-4">
                <Link href="/contacto">
                  <span className="text-2xl font-serif tracking-wide hover:text-accent transition-colors">
                    Contacto
                  </span>
                </Link>
              </li>
            </ul>
            
            <div className="text-center text-sm text-muted-foreground pb-8">
              <p>CABAL Eventos</p>
              <a href="mailto:atencion.cabal@gmail.com" className="block mt-2">atencion.cabal@gmail.com</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
