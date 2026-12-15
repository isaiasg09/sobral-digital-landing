import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../config';
import { useIdioma } from '../../i18n/IdiomaContext';
import { btnLink, btnPrincipal, rotulo, secao, textoApoio } from '../ui/estilos';

export function Diagnostico() {
  const { idioma, t } = useIdioma();

  return (
    <section id="diagnostico" aria-labelledby="cta-titulo" className={`${secao} !pt-0`}>
      <div className="grid items-center gap-8 rounded-sd-lg bg-sd-pedra px-5 py-8 sm:p-10 lg:grid-cols-[1.2fr_.8fr] lg:p-14">
        <div className="grid justify-items-start gap-4">
          <span className={rotulo}>{t.diagnostico.rotulo}</span>
          <h2 id="cta-titulo" className="font-display text-sd-h2">
            {t.diagnostico.h2Antes}
            <span className="text-sd-esmeralda">{t.diagnostico.h2Destaque}</span>
            {t.diagnostico.h2Depois}
          </h2>
          <p className={textoApoio}>{t.diagnostico.texto}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 [&>a:first-child]:w-full sm:[&>a:first-child]:w-auto">
          <a href={buildWhatsAppUrl(undefined, idioma)} target="_blank" rel="noopener noreferrer" className={btnPrincipal}>
            <MessageCircle className="size-5" aria-hidden="true" /> {t.diagnostico.ctaPrincipal}
          </a>
          <a href="#projetos" className={btnLink}>{t.diagnostico.ctaSecundario}</a>
        </div>
      </div>
    </section>
  );
}
