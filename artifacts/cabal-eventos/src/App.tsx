import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AnalyticsConsentProvider, AnalyticsTracker } from '@/components/analytics/AnalyticsConsent';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import Home from '@/pages/Home';
import Servicios from '@/pages/Servicios';
import Nosotros from '@/pages/Nosotros';
import Contacto from '@/pages/Contacto';
import AvisoPrivacidad from '@/pages/AvisoPrivacidad';
import TerminosCondiciones from '@/pages/TerminosCondiciones';
import Retroalimentacion from '@/pages/Retroalimentacion';
import Testimonio from '@/pages/Testimonio';

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/servicios" component={Servicios} />
      <Route path="/nosotros" component={Nosotros} />
      <Route path="/contacto" component={Contacto} />
      <Route path="/aviso-de-privacidad" component={AvisoPrivacidad} />
      <Route path="/terminos-y-condiciones" component={TerminosCondiciones} />
      <Route path="/retroalimentacion" component={Retroalimentacion} />
      <Route path="/testimonio" component={Testimonio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <TooltipProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <AnalyticsConsentProvider>
          <Router />
          <AnalyticsTracker />
        </AnalyticsConsentProvider>
      </WouterRouter>
      <Toaster />
      <Analytics />
      <SpeedInsights />
    </TooltipProvider>
  );
}

export default App;
