import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <PageWrapper>
      <div className="flex-1 w-full flex items-center justify-center bg-background py-24">
        <div className="text-center max-w-md mx-auto px-6">
          <h1 className="text-6xl md:text-8xl font-serif text-accent mb-6">
            404
          </h1>
          <h2 className="text-2xl font-serif text-foreground mb-4">
            Página no encontrada
          </h2>
          <p className="text-muted-foreground mb-8">
            Lo sentimos, la página que buscas no existe o ha sido movida.
          </p>
          <Link href="/">
            <Button className="rounded-none bg-foreground text-background hover:bg-foreground/90">
              Volver al inicio
            </Button>
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
