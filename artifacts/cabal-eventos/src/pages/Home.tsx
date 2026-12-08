import { PageWrapper } from "@/components/layout/PageWrapper";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Assets
import heroImg from "@/assets/images/hero-montaje.webp";
import heroImgMobile from "@/assets/images/hero-montaje-mobile.webp";
import socialesImg from "@/assets/images/sociales-mariachi.webp";
import corpImg1 from "@/assets/images/corporativo-hyundai.webp";
import veronicaImg from "@/assets/images/veronica-portrait.webp";
import introImg1 from "@/assets/images/intro-montaje-bar.webp";
import introImg2 from "@/assets/images/intro-cena.webp";

import g1 from "@/assets/images/gallery-1-terracota.webp";
import g2 from "@/assets/images/gallery-2-floral-centro.webp";
import g5 from "@/assets/images/gallery-5-cocktail.webp";
import g6 from "@/assets/images/gallery-6-carpa-blanca.webp";
import g9 from "@/assets/images/gallery-9-beso-bn.webp";
import g10 from "@/assets/images/gallery-10-pastel.webp";
import g11 from "@/assets/images/gallery-11-gala.webp";
import g12 from "@/assets/images/gallery-12-familia-bn.webp";
import g13 from "@/assets/images/gallery-13-velas-girasoles.webp";

export default function Home() {
  const galleryItems = [
    { src: g1, alt: "Montaje completo de evento al aire libre", caption: "Montaje y decoración", width: 1100, height: 733 },
    { src: g2, alt: "Mesa montada con arreglo floral y decoración", width: 1204, height: 1600 },
    { src: g12, alt: "Familia y amigos reunidos durante una celebración temática", width: 1100, height: 733 },
    { src: g6, alt: "Mesa larga bajo carpa blanca con ambientación floral", width: 1204, height: 1600 },
    { src: g13, alt: "Detalle de mesa con velas, girasoles y elementos rústicos", width: 1100, height: 1467 },
    { src: g10, alt: "Pastel de bodas decorado con flores amarillas", width: 1200, height: 1600 },
    { src: g9, alt: "Pareja durante una celebración bajo una estructura de tela", caption: "Evento social", width: 1200, height: 1600 },
    { src: g5, alt: "Cócteles y servicio de bebidas durante un evento", caption: "Coordinación en sitio", width: 1204, height: 1600 },
    { src: g11, alt: "Producción de iluminación y montaje para un evento nocturno", width: 1100, height: 1370 },
  ];

  return (
    <PageWrapper>
      {/* 1. HERO */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            srcSet={`${heroImgMobile} 800w, ${heroImg} 1440w`}
            sizes="100vw"
            alt="Montaje de evento"
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1440}
            height={1920}
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center text-[#F9F6F0] flex flex-col items-center">
          <span className="text-xs md:text-sm uppercase tracking-[0.3em] font-bold mb-4 opacity-90">
            CABAL Eventos
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6 max-w-4xl leading-tight">
            Eventos pensados de principio a fin.
          </h1>
          <p className="text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-10 opacity-90 font-light tracking-wide">
            Planeación, organización, coordinación y producción de eventos sociales y corporativos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/contacto" data-testid="link-home-hero-hablemos">
              <Button size="lg" className="w-full sm:w-auto rounded-none bg-[#F9F6F0] text-[#151515] hover:bg-[#E6DFD3]">
                Hablemos de tu evento
              </Button>
            </Link>
            <a href="#galeria" data-testid="link-home-hero-galeria">
              <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-none border-[#F9F6F0] text-[#F9F6F0] hover:bg-white/10 hover:text-white">
                Conoce nuestro trabajo
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCCIÓN */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <span className="text-xs uppercase tracking-widest font-bold text-accent mb-6 block">
            CABAL Eventos
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight text-foreground">
            Cada evento comienza con una idea. Nosotros ayudamos a convertirla en una experiencia bien ejecutada.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Acompañamos la planeación, organización, coordinación y producción de eventos, cuidando desde la estructura general hasta los detalles que hacen que cada celebración o encuentro tenga identidad propia.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto mt-14 text-left">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={introImg1}
                alt="Ambientación y mobiliario de un evento"
                className="w-full h-full object-cover"
                loading="lazy"
                width={1200}
                height={1600}
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden sm:mt-12">
              <img
                src={introImg2}
                alt="Centro de mesa floral bajo carpa en un evento"
                className="w-full h-full object-cover"
                loading="lazy"
                width={1080}
                height={1435}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUÉ HACEMOS */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-16">
            De la planeación al último detalle.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
            <div className="flex flex-col border-t border-border pt-6">
              <h3 className="text-xl font-serif mb-4">Planeación</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Definimos necesidades, prioridades y la estructura general del evento.
              </p>
            </div>
            <div className="flex flex-col border-t border-border pt-6">
              <h3 className="text-xl font-serif mb-4">Organización</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Ordenamos los elementos necesarios para llevar el evento de la idea a la ejecución.
              </p>
            </div>
            <div className="flex flex-col border-t border-border pt-6">
              <h3 className="text-xl font-serif mb-4">Coordinación</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Damos seguimiento a los diferentes participantes y momentos para que el evento avance de forma organizada.
              </p>
            </div>
            <div className="flex flex-col border-t border-border pt-6">
              <h3 className="text-xl font-serif mb-4">Producción</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Integramos montaje, ambientación y ejecución para materializar la experiencia planeada.
              </p>
            </div>
          </div>

          <div className="mt-20 max-w-4xl mx-auto text-center flex flex-col md:flex-row justify-center gap-12 text-sm uppercase tracking-wider text-muted-foreground">
            <div>
              <strong className="text-foreground block mb-2 font-serif capitalize text-lg">Eventos sociales</strong>
              Bodas · XV años · Graduaciones · Celebraciones
            </div>
            <div>
              <strong className="text-foreground block mb-2 font-serif capitalize text-lg">Eventos corporativos</strong>
              Eventos empresariales · Congresos
            </div>
          </div>
        </div>
      </section>

      {/* 4. GALERÍA */}
      <section id="galeria" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-5 block">Trabajo real</span>
            <h2 className="text-3xl md:text-4xl font-serif">Eventos que toman forma.</h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mt-5">
              Una selección de eventos, montajes y experiencias coordinadas por CABAL.
            </p>
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryItems.map((item) => (
              <div key={item.src} className="break-inside-avoid overflow-hidden group">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  width={item.width}
                  height={item.height}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {item.caption && (
                  <p className="pt-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {item.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SOCIALES + CORPORATIVOS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="sr-only">Eventos sociales y corporativos</h2>
          {/* Bloque Sociales */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl md:text-3xl font-serif mb-6">Bodas, XV años, graduaciones y celebraciones.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Acompañamos la planeación y coordinación de experiencias personales, cuidando que cada detalle refleje la identidad y propósito de tu celebración, mientras garantizamos una ejecución fluida de principio a fin.
              </p>
            </div>
            <div className="order-1 md:order-2 overflow-hidden aspect-[4/5] md:aspect-square">
              <img src={socialesImg} alt="Celebración social con mariachi" className="w-full h-full object-cover" loading="lazy" width={1204} height={1600} />
            </div>
          </div>

          {/* Bloque Corporativos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="overflow-hidden aspect-[4/5] md:aspect-square">
              <img src={corpImg1} alt="Montaje evento empresarial" className="w-full h-full object-cover" loading="lazy" width={1440} height={1440} />
            </div>
            <div className="pl-0 md:pl-8">
              <h3 className="text-2xl md:text-3xl font-serif mb-6">Eventos empresariales, congresos y encuentros profesionales.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Organización, coordinación y producción de eventos a nivel institucional. Estructuramos el flujo de trabajo, la logística y la ejecución para cumplir con los objetivos de tu empresa, asegurando un entorno profesional impecable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NOSOTROS (Verónica) */}
      <section className="py-24 bg-secondary/20 border-y border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 aspect-[3/4] overflow-hidden">
              <img src={veronicaImg} alt="Verónica Díaz López" className="w-full h-full object-cover" loading="lazy" width={703} height={1200} />
            </div>
            <div className="md:col-span-7">
              <span className="text-xs uppercase tracking-widest font-bold text-accent mb-4 block">Detrás de CABAL</span>
              <h2 className="text-3xl md:text-4xl font-serif mb-2">Verónica Díaz López</h2>
              <p className="text-sm uppercase tracking-wider text-muted-foreground mb-8">Dirección y coordinación de eventos</p>
              
              <div className="space-y-6 text-foreground/80 leading-relaxed">
                <p>
                  Cada evento requiere organización, comunicación y atención a los detalles. Desde CABAL, Verónica dirige y coordina el trabajo necesario para transformar una idea en una experiencia cuidadosamente ejecutada.
                </p>
                <p>
                  Con formación especializada en planeación de eventos, su enfoque combina metodología rigurosa con sensibilidad estética, liderando equipos multidisciplinarios para asegurar que el desarrollo del evento ocurra exactamente como se planeó.
                </p>
              </div>
              
              <div className="mt-10">
                <Link href="/nosotros">
                  <Button variant="outline" className="rounded-none uppercase text-xs tracking-widest">
                    Conoce más del equipo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 TESTIMONIOS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-5 block">Testimonios</span>
            <h2 className="text-3xl md:text-4xl font-serif">Lo que dicen nuestros clientes.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14 max-w-5xl mx-auto">
            <figure className="flex flex-col border-t border-border pt-8">
              <p className="font-serif text-3xl text-accent leading-none mb-4" aria-hidden="true">&ldquo;</p>
              <blockquote className="text-foreground/90 leading-relaxed">
                Estuvo al tiro con todo y con super buena actitud siempre. Se encargó 100% de hablar con los proveedores. De verdad sin Vero no hubiera disfrutado igual.
              </blockquote>
            </figure>

            <figure className="flex flex-col border-t border-border pt-8">
              <p className="font-serif text-3xl text-accent leading-none mb-4" aria-hidden="true">&ldquo;</p>
              <blockquote className="text-foreground/90 leading-relaxed">
                Muchas gracias a Ti por todo tu apoyo, primero con temas de limpieza, permisos, llamada al alcalde, museo, en todo corazón!! Mil mil gracias. Y con la torna que bárbara primero felicitarte por tu equipo de trabajo y por tus muchachos del continental Supper bien presentados y todo atendido muy muy bien !! Muchísimas gracias corazón, por siempre estar atentísima en todo y resolviendo todo!! Dios te bendiga y vas a llegar muy lejos corazón en lo que haces ... espero en Dios poder coincidir en otra cosa y me llevo momentos Supper hermosos contigo.
              </blockquote>
            </figure>

            <figure className="flex flex-col border-t border-border pt-8">
              <p className="font-serif text-3xl text-accent leading-none mb-4" aria-hidden="true">&ldquo;</p>
              <blockquote className="text-foreground/90 leading-relaxed">
                Vero, yo también quiero agradecer por su servicio, fue verdaderamente excepcional. Su amabilidad, eficiencia y profesionalismo hicieron que nuestra experiencia fuera inolvidable, no se diga, su atención a cada detalle fueron fundamentales para que nuestra estancia y la de los invitados fuera inolvidable, por siempre gracias!!
              </blockquote>
            </figure>

            <figure className="flex flex-col border-t border-border pt-8">
              <p className="font-serif text-3xl text-accent leading-none mb-4" aria-hidden="true">&ldquo;</p>
              <blockquote className="text-foreground/90 leading-relaxed">
                CABAL va que vuela pa las grandes ligas!! De mí te acuerdas. Recomendación 100/100.
              </blockquote>
            </figure>
          </div>
        </div>
      </section>

      {/* 7. CTA FINAL */}
      <section className="py-32 bg-foreground text-background text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#F9F6F0]">Hablemos de tu próximo evento.</h2>
          <p className="text-[#A3A3A3] mb-12 text-lg">
            Cuéntanos qué estás planeando y comencemos a darle forma.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href="https://wa.me/528662809690?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20la%20planeaci%C3%B3n%20de%20un%20evento."
              onClick={() => trackEvent("whatsapp_click")}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
              data-testid="link-home-whatsapp"
            >
              <Button size="lg" className="w-full rounded-none bg-[#F9F6F0] text-foreground hover:bg-[#E6DFD3]">
                Contactar por WhatsApp
              </Button>
            </a>
            <a href="mailto:contacto@cabaleventos.mx" onClick={() => trackEvent("email_click")} data-testid="link-home-correo" className="uppercase text-xs tracking-widest font-bold text-[#C5A880] hover:text-[#F9F6F0] transition-colors border-b border-transparent hover:border-[#F9F6F0] pb-1">
              Enviar correo
            </a>
          </div>
        </div>
      </section>

    </PageWrapper>
  );
}
