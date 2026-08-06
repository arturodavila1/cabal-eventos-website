import { PageWrapper } from "@/components/layout/PageWrapper";
import { terminosCondicionesContent } from "@/content/terminos-condiciones";

export default function TerminosCondiciones() {
  return (
    <PageWrapper>
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-3xl">
          <header className="mb-16 border-b border-border pb-12">
            <h1 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">
              {terminosCondicionesContent.title}
            </h1>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              {terminosCondicionesContent.lastUpdated}
            </p>
          </header>
          
          <div className="prose prose-stone prose-p:text-muted-foreground prose-headings:font-serif prose-headings:font-normal prose-headings:text-foreground prose-li:text-muted-foreground max-w-none">
            <p className="lead text-lg md:text-xl text-foreground mb-12">
              {terminosCondicionesContent.intro}
            </p>
            
            {terminosCondicionesContent.sections.map((section, idx) => (
              <div key={idx} className="mb-12">
                <h2 className="text-2xl mt-0 mb-6">{section.heading}</h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="mb-4">{p}</p>
                ))}
              </div>
            ))}
            
            <div className="mt-16 pt-8 border-t border-border">
              <p className="text-sm italic text-muted-foreground text-center">
                {terminosCondicionesContent.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
