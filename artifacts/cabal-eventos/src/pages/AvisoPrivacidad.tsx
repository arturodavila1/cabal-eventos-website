import { PageWrapper } from "@/components/layout/PageWrapper";
import { avisoPrivacidadContent } from "@/content/aviso-privacidad";

export default function AvisoPrivacidad() {
  return (
    <PageWrapper>
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-3xl">
          <header className="mb-16 border-b border-border pb-12">
            <h1 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">
              {avisoPrivacidadContent.title}
            </h1>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              {avisoPrivacidadContent.lastUpdated}
            </p>
          </header>
          
          <div className="prose prose-stone prose-p:text-muted-foreground prose-headings:font-serif prose-headings:font-normal prose-headings:text-foreground prose-li:text-muted-foreground max-w-none">
            <p className="lead text-lg md:text-xl text-foreground mb-12">
              {avisoPrivacidadContent.intro}
            </p>
            
            {avisoPrivacidadContent.sections.map((section, idx) => (
              <div key={idx} className="mb-12">
                <h2 className="text-2xl mt-0 mb-6">{section.heading}</h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="mb-4">{p}</p>
                ))}
                
                {section.list && (
                  <ul className="list-disc pl-5 mb-6 space-y-2">
                    {section.list.map((item, lIdx) => (
                      <li key={lIdx}>{item}</li>
                    ))}
                  </ul>
                )}
                
                {section.afterList && (
                  <p className="mt-4">{section.afterList}</p>
                )}
              </div>
            ))}
            
            <div className="mt-16 pt-8 border-t border-border">
              <p className="text-sm italic text-muted-foreground text-center">
                {avisoPrivacidadContent.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
