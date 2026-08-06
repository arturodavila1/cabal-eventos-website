import { PageWrapper } from "@/components/layout/PageWrapper";
import veronicaPortrait from "@/assets/images/veronica-portrait.jpg";
import veronicaCoordinando from "@/assets/images/veronica-coordinando.jpg";
import equipoCabal from "@/assets/images/equipo-cabal.jpg";

export default function Nosotros() {
  return (
    <PageWrapper>
      {/* Intro */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <span className="text-xs uppercase tracking-widest font-bold text-accent mb-6 block">Sobre Nosotros</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 text-foreground">
            Orden, estructura y atención al detalle.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            CABAL Eventos es una agencia dedicada a la planeación, organización, coordinación y producción de eventos sociales y corporativos, operando desde Coahuila, México. Nuestro enfoque se centra en brindar certeza logística y ejecución impecable para cada proyecto que asumimos.
          </p>
        </div>
      </section>

      {/* Verónica */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <span className="text-xs uppercase tracking-widest font-bold text-accent block">Dirección</span>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">Verónica Díaz López</h2>
              <p className="text-sm uppercase tracking-wider text-muted-foreground border-b border-border pb-6">
                Dirección y coordinación de eventos
              </p>
              
              <div className="text-foreground/80 leading-relaxed space-y-6 pt-4">
                <p>
                  Cada evento exitoso es el resultado de un sistema organizado, comunicación clara y una estricta atención a los detalles. Al frente de CABAL Eventos, Verónica Díaz López dirige y coordina el trabajo necesario para transformar conceptos iniciales en experiencias de alto nivel.
                </p>
                <p>
                  Con formación especializada en planeación de eventos, Verónica aplica una metodología operativa estructurada. Su responsabilidad abarca desde la planificación general hasta la resolución de imprevistos durante la ejecución, liderando al equipo para asegurar que el evento se desarrolle de manera fluida y profesional.
                </p>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={veronicaPortrait} 
                  alt="Verónica Díaz López - Retrato" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galería de trabajo / Equipo */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-serif mb-6">Trabajo en campo</h2>
            <p className="text-muted-foreground">
              La planeación es solo la primera mitad del trabajo. La segunda mitad ocurre en el lugar del evento, donde nuestro equipo coordina proveedores, tiempos y logística en tiempo real.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="overflow-hidden aspect-[4/5] group">
              <img 
                src={veronicaCoordinando} 
                alt="Verónica coordinando un evento en vivo" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="overflow-hidden aspect-[4/5] group">
              <img 
                src={equipoCabal} 
                alt="Equipo CABAL trabajando" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
