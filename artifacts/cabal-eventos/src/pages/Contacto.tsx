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
                Cuéntanos qué estás planeando, la fecha aproximada y el tipo de evento que tienes en mente. Estamos listos para comenzar a darle forma.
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
                
                <div className="pt-6 flex gap-6">
                  <a href="https://www.instagram.com/cabal.eventos/" target="_blank" rel="noopener noreferrer" className="text-sm uppercase tracking-wider font-medium text-foreground hover:text-accent transition-colors">
                    Instagram
                  </a>
                  <a href="https://www.facebook.com/cabaleventos.mx" target="_blank" rel="noopener noreferrer" className="text-sm uppercase tracking-wider font-medium text-foreground hover:text-accent transition-colors">
                    Facebook
                  </a>
                </div>
              </div>
            </div>
            
            {/* Action Card */}
            <div className="bg-secondary/30 p-8 md:p-12 border border-border flex flex-col justify-center items-center text-center">
              <div className="w-full mb-10">
                <span className="text-xs uppercase tracking-widest font-bold text-accent mb-5 block">Tu próximo evento</span>
                <h2 className="text-3xl md:text-4xl font-serif mb-5">Cuéntanos qué tienes en mente.</h2>
                <p className="text-muted-foreground leading-relaxed text-sm max-w-md mx-auto">
                  Compártenos la fecha, el tipo de evento y lo que tienes en mente. A partir de ahí podemos conocer tus necesidades y conversar sobre cómo apoyarte.
                </p>
              </div>
              <h2 className="text-2xl font-serif mb-4">¿Prefieres escribirnos ahora?</h2>
              <p className="text-muted-foreground mb-10 text-sm">
                La forma más rápida de obtener una respuesta sobre disponibilidad es a través de WhatsApp.
              </p>
              
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full mb-6"
                data-testid="link-contacto-whatsapp-btn"
              >
                <Button size="lg" className="w-full rounded-none h-14 text-base tracking-widest">
                  Iniciar chat por WhatsApp
                </Button>
              </a>
              
              <div className="w-full flex items-center justify-center gap-4 mb-6 text-muted-foreground">
                <span className="h-px bg-border flex-1"></span>
                <span className="text-xs uppercase">o también</span>
                <span className="h-px bg-border flex-1"></span>
              </div>
              
              <a href="mailto:contacto@cabaleventos.mx" className="w-full" data-testid="link-contacto-email-btn">
                <Button variant="outline" size="lg" className="w-full rounded-none h-14 text-base tracking-widest bg-transparent">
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
