import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../config';
import { btnLink, btnPrincipal, rotulo, secao, textoApoio } from '../ui/estilos';

export function Diagnostico() {
  return (
    <section id="diagnostico" aria-labelledby="cta-titulo" className={`${secao} !pt-0`}>
      <div className="grid items-center gap-8 rounded-sd-lg bg-sd-pedra px-5 py-8 sm:p-10 lg:grid-cols-[1.2fr_.8fr] lg:p-14">
        <div className="grid justify-items-start gap-4">
          <span className={rotulo}>Diagnóstico gratuito</span>
          <h2 id="cta-titulo" className="font-display text-sd-h2">
            Acenda sua <span className="text-sd-esmeralda">vitrine</span>.
          </h2>
          <p className={textoApoio}>
            Conte como o seu negócio funciona hoje. A gente olha sua presença digital e responde com o que faria — o investimento vem depois, sob diagnóstico.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 [&>a:first-child]:w-full sm:[&>a:first-child]:w-auto">
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={btnPrincipal}>
            <MessageCircle className="size-5" aria-hidden="true" /> Pedir diagnóstico no WhatsApp
          </a>
          <a href="#projetos" className={btnLink}>Ver projetos antes</a>
        </div>
      </div>
    </section>
  );
}
