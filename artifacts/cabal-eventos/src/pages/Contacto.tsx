import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";

export default function Contacto() {
  const whatsappUrl = "https://wa.me/528662809690?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20la%20planeaci%C3%B3n%20de%20un%20evento.";
  
  return (
    <PageWrapper>
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Info Section */}
            <div className="flex flex-col justify-center">
              <span className="text-xs uppercase tracking-widest font-bold text-accent mb-6 block">Contacto</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 text-foreground leading-tight">
                Hablemos de tu próximo evento.
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                Cuéntanos qué estás planeando. Nosotros te ayudamos a convertirlo en una experiencia bien ejecutada.
              </p>
              
              <div className="space-y-8">
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-widest text-foreground mb-2">Teléfono / WhatsApp</h2>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-lg text-muted-foreground hover:text-accent transition-colors">
                    866 280 9690
                  </a>
                </div>
                
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-widest text-foreground mb-2">Correo electrónico</h2>
                  <a href="mailto:contacto@cabaleventos.mx" className="text-lg text-muted-foreground hover:text-accent transition-colors">
                    contacto@cabaleventos.mx
                  </a>
                </div>
                
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-widest text-foreground mb-2">Dirección</h2>
                  <address className="not-italic text-lg text-muted-foreground">
                    CABAL Eventos<br/>
                    Calle Matías Ramos #560, C.P. 25718<br/>
                    Monclova, Coahuila, México<br/>
                    cabaleventos.mx
                  </address>
                </div>
              </div>
            </div>
            
            {/* Action Card */}
            <div className="bg-secondary/30 p-8 md:p-12 border border-border flex flex-col justify-center items-center text-center">
              <div className="w-full mb-10">
                <span className="text-xs uppercase tracking-widest font-bold text-accent mb-5 block">Tu próximo evento</span>
                <h2 className="text-3xl md:text-4xl font-serif mb-5">Cuéntanos qué tienes en mente.</h2>
                <p className="text-muted-foreground leading-relaxed text-sm max-w-md mx-auto">
                  Comparte la fecha aproximada y el tipo de evento. Nosotros nos encargamos del resto.
                </p>
              </div>
              
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full mb-8"
                data-testid="link-contacto-whatsapp-btn"
              >
                <Button size="lg" className="w-full rounded-none h-16 text-sm tracking-widest">
                  Iniciar chat por WhatsApp
                </Button>
              </a>
              
              <a href="mailto:contacto@cabaleventos.mx" className="w-full" data-testid="link-contacto-email-btn">
                <Button variant="outline" size="lg" className="w-full rounded-none h-12 text-sm tracking-widest bg-transparent">
                  Enviar correo electrónico
                </Button>
              </a>
            </div>

          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
