import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { IdiomaProvider, useIdioma } from './i18n/IdiomaContext';
import { AvisoCookies, lerConsentimento } from './components/layout/AvisoCookies';
import { Cabecalho } from './components/layout/Cabecalho';
import { Rodape } from './components/layout/Rodape';
import { WhatsAppFixo } from './components/layout/WhatsAppFixo';
import { Abertura } from './components/secoes/Abertura';
import { Decisoes } from './components/secoes/Decisoes';
import { Portfolio } from './components/secoes/Portfolio';
import { ProcessoDisco } from './components/secoes/ProcessoDisco';
import { Duvidas } from './components/secoes/Duvidas';
import { Diagnostico } from './components/secoes/Diagnostico';
import { CelularViajante } from './components/secoes/CelularViajante';

function ConteudoApp() {
  const { t } = useIdioma();
  const reduz = useReducedMotion();
  const [analyticsAtivo, setAnalyticsAtivo] = useState(() => lerConsentimento() === 'accepted');

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sd-sm focus:bg-white focus:px-4 focus:py-3 focus:font-bold"
      >
        {t.app.pularConteudo}
      </a>
      <Cabecalho noite={!reduz} />
      <main id="conteudo">
        <Abertura />
        <Decisoes />
        <Portfolio />
        <ProcessoDisco />
        <Duvidas />
        <Diagnostico />
      </main>
      <CelularViajante />
      <Rodape />
      <WhatsAppFixo />
      <AvisoCookies onEscolha={setAnalyticsAtivo} />
      {analyticsAtivo && <Analytics />}
    </>
  );
}

// Variante experimental (LAB): a página começa no escuro e a rolagem conta a história.
// A versão aprovada continua em ../sobral-digital-landing.
export function App() {
  return (
    <IdiomaProvider>
      <ConteudoApp />
    </IdiomaProvider>
  );
}
