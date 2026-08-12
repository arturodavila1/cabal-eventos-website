import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import socialesImg from "@/assets/images/gallery-7-ceremonia-bn.jpg";

export default function Servicios() {
  return (
    <PageWrapper>
      {/* Hero Breve */}
      <section className="relative pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <span className="text-xs uppercase tracking-widest font-bold text-accent mb-6 block">Nuestros Servicios</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 text-foreground">
            Planeación y producción de eventos.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Un servicio integral estructurado en cuatro pilares fundamentales para garantizar el éxito de tu celebración o encuentro.
          </p>
        </div>
      </section>

      {/* Los 4 Pilares */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <h2 className="sr-only">Nuestro proceso de trabajo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 max-w-7xl mx-auto">
            <div className="border-l border-border pl-6">
              <span className="text-3xl font-serif text-muted-foreground/30 block mb-4">01</span>
              <h3 className="text-xl font-serif mb-3">Planeación</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Definimos las bases: necesidades, prioridades operativas, presupuesto estimado y la estructura general del evento antes de tomar decisiones de ejecución.
              </p>
            </div>
            <div className="border-l border-border pl-6">
              <span className="text-3xl font-serif text-muted-foreground/30 block mb-4">02</span>
              <h3 className="text-xl font-serif mb-3">Organización</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Estructuramos el cronograma, gestionamos proveedores y ordenamos meticulosamente los elementos necesarios para llevar el evento de la idea a la realidad.
              </p>
            </div>
            <div className="border-l border-border pl-6">
              <span className="text-3xl font-serif text-muted-foreground/30 block mb-4">03</span>
              <h3 className="text-xl font-serif mb-3">Coordinación</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                El día del evento, damos seguimiento a los diferentes participantes, proveedores y momentos del programa para que todo avance de forma organizada.
              </p>
            </div>
            <div className="border-l border-border pl-6">
              <span className="text-3xl font-serif text-muted-foreground/30 block mb-4">04</span>
              <h3 className="text-xl font-serif mb-3">Producción</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Integramos la logística con el diseño, cuidando el montaje, la ambientación y la ejecución técnica para materializar la experiencia visual y operativa planeada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Eventos Sociales */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <span className="text-xs uppercase tracking-widest text-accent mb-4 block font-bold">Experiencias Personales</span>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Eventos sociales</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Asesoramos y ejecutamos eventos sociales de diversa escala, enfocándonos en que los anfitriones disfruten su celebración sin preocuparse por la logística ni los imprevistos del día.
                </p>
                <p>
                  Abarcamos el diseño espacial, el montaje decorativo y el ritmo del evento para:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-foreground">
                  <li>Bodas</li>
                  <li>XV años</li>
                  <li>Graduaciones</li>
                  <li>Celebraciones familiares y aniversarios</li>
                </ul>
              </div>
            </div>
            <div className="order-1 md:order-2 aspect-[3/4] overflow-hidden">
              <img src={socialesImg} alt="Coordinación de evento social" className="w-full h-full object-cover" loading="lazy" width={1237} height={1600} />
            </div>
          </div>
        </div>
      </section>

      {/* Eventos Corporativos */}
      <section className="py-24 bg-secondary/10 border-t border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="max-w-3xl mx-auto">
            <div>
              <span className="text-xs uppercase tracking-widest text-accent mb-4 block font-bold">Servicios Empresariales</span>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Eventos corporativos</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Producimos encuentros institucionales con un nivel de exigencia riguroso. Entendemos la importancia de la imagen corporativa, el cumplimiento de agendas y la atención a invitados especiales.
                </p>
                <p>
                  Proporcionamos la infraestructura, logística y organización necesaria para:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-foreground">
                  <li>Eventos empresariales (lanzamientos, activaciones)</li>
                  <li>Congresos y convenciones</li>
                  <li>Cenas de fin de año e incentivos</li>
                  <li>Encuentros de networking profesional</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="py-24 md:py-32 bg-background border-t border-border">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="max-w-3xl mb-16 md:mb-20">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-5 block">Cómo trabajamos</span>
            <h2 className="text-3xl md:text-5xl font-serif mb-6">De la idea al día del evento.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Cada evento parte de una idea. CABAL ayuda a darle estructura, coordinar sus elementos y llevarla hasta la ejecución.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            <div className="border-t border-border pt-5">
              <span className="text-4xl md:text-5xl font-serif text-muted-foreground/40 block mb-6">01</span>
              <h3 className="text-xl font-serif mb-3">Entendemos</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Conocemos el tipo de evento, lo que buscas lograr y las necesidades principales.
              </p>
            </div>
            <div className="border-t border-border pt-5">
              <span className="text-4xl md:text-5xl font-serif text-muted-foreground/40 block mb-6">02</span>
              <h3 className="text-xl font-serif mb-3">Planeamos</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Organizamos los elementos necesarios para convertir la idea en un plan claro.
              </p>
            </div>
            <div className="border-t border-border pt-5">
              <span className="text-4xl md:text-5xl font-serif text-muted-foreground/40 block mb-6">03</span>
              <h3 className="text-xl font-serif mb-3">Coordinamos</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Damos seguimiento a tiempos, proveedores, montaje y detalles previos al evento.
              </p>
            </div>
            <div className="border-t border-border pt-5">
              <span className="text-4xl md:text-5xl font-serif text-muted-foreground/40 block mb-6">04</span>
              <h3 className="text-xl font-serif mb-3">Ejecutamos</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Coordinamos la operación para que cada elemento suceda conforme a lo planeado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-foreground text-background text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-serif mb-8 text-[#F9F6F0]">¿Listo para comenzar la planeación?</h2>
          <Link href="/contacto">
            <Button size="lg" className="rounded-none bg-[#F9F6F0] text-foreground hover:bg-[#E6DFD3]">
              Cuéntanos sobre tu evento
            </Button>
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
}
