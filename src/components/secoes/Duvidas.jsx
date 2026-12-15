import { useIdioma } from '../../i18n/IdiomaContext';
import { cabecalhoSecao, rotulo, secao } from '../ui/estilos';

export function Duvidas() {
  const { idioma, t } = useIdioma();

  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className={secao}>
      <header className={cabecalhoSecao}>
        <span className={rotulo}>{t.duvidas.rotulo}</span>
        <h2 id="duvidas-titulo" className="font-display text-sd-h2">
          {t.duvidas.h2Antes}
          <span className="text-sd-esmeralda">{t.duvidas.h2Destaque}</span>
          {t.duvidas.h2Depois}
        </h2>
      </header>
      <div className="max-w-[820px]">
        {t.duvidas.itens.map((f, i) => (
          <details key={`${idioma}-${i}`} open={i === 0} className="group border-b border-sd-linha first:border-t">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-sd-sm px-1 py-3 font-display text-lg font-bold tracking-[-.02em] text-sd-tinta transition-colors duration-sd-fast ease-sd hover:text-sd-esmeralda [&::-webkit-details-marker]:hidden">
              {f.pergunta}
              <span aria-hidden="true" className="grid size-7 flex-none place-items-center rounded-full bg-sd-pedra text-sd-esmeralda transition-transform duration-sd-base ease-sd group-open:rotate-45 motion-reduce:transition-none">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 6v12M6 12h12" /></svg>
              </span>
            </summary>
            <div className="max-w-[65ch] pb-5 pl-1 pr-12 font-body text-base text-sd-cinza group-open:animate-sd-surgir">{f.resposta}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
