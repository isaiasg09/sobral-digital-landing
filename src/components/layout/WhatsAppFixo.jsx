import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../config';
import { useIdioma } from '../../i18n/IdiomaContext';

// Só no celular. Some na abertura, nas decisões (que têm o próprio botão) e no CTA final: nunca dois WhatsApp visíveis.
export function WhatsAppFixo() {
  const { idioma, t } = useIdioma();
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const ids = ['inicio', 'decisoes', 'diagnostico'];
    const alvos = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const naTela = new Map();
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => naTela.set(e.target.id, e.isIntersecting));
      setVisivel(ids.every((id) => !naTela.get(id)));
    });
    alvos.forEach((a) => obs.observe(a));
    return () => obs.disconnect();
  }, []);

  return (
    <a
      href={buildWhatsAppUrl(undefined, idioma)}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!visivel}
      tabIndex={visivel ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-sd-esmeralda pl-[18px] pr-[22px] font-body text-sm font-bold text-white shadow-sd transition-[opacity,transform,box-shadow] duration-sd-base ease-sd hover:shadow-sd-glow md:hidden ${visivel ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <MessageCircle className="size-5" aria-hidden="true" /> {t.whatsappFixo.rotulo}
    </a>
  );
}
