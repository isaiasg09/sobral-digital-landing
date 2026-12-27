import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useIdioma } from '../../i18n/IdiomaContext';
import { viagem } from '../../lib/viagem';
import { MockupCelular, Selo } from '../ui/Mockup';
import { cabecalhoSecao, rotulo, secao, textoApoio } from '../ui/estilos';

// Só projetos de estudo reais (sites/PORTFOLIO_E_CASES.md), com selo. Sem métricas nem depoimentos.
// Cidade = a que o próprio site mostra. Prints em 1440 × 900 e 390 × 844 (Cafeteria do Carmo e Doce Tempero: 2026-12-08).
const projetos = [
  { nome: 'Café & Prosa', id: 'caepro', nicho: 'cafe', url: 'https://caepro.vercel.app/' },
  { nome: 'Cafeteria do Carmo', id: 'cafeteriadocarmo', nicho: 'cafe', url: 'https://cafeteriadocarmo.vercel.app/' },
  { nome: 'Clínica Veterinária Hauer', id: 'hauer', nicho: 'clinica', url: 'https://clinicahauer.vercel.app/' },
  { nome: 'Freva Café', id: 'freva', nicho: 'cafe', url: 'https://frevacafe.vercel.app/' },
  { nome: 'Doce Tempero', id: 'docetempero', nicho: 'padaria', url: 'https://racing-slate-ao6zji7.tmp.now/' },
  { nome: 'MB Coffee Design', id: 'mbcoffee', nicho: 'cafe', url: 'https://mbcoffeedesign.vercel.app/' },
];

// Palavra do nicho: com o mouse em cima mostra o print do celular e acende os cards daquele nicho.
function Revela({ id, nicho, setFoco, children }) {
  return (
    <span
      onPointerEnter={(e) => e.pointerType === 'mouse' && setFoco(nicho)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setFoco(null)}
      className="group/r relative inline-block cursor-default text-sd-tinta underline decoration-sd-esmeralda decoration-dotted decoration-[1.5px] underline-offset-[5px]"
    >
      {children}
      <img
        src={`/telas/${id}-mob.jpg`}
        alt=""
        width="390"
        height="844"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 hidden w-[120px] -translate-x-1/2 translate-y-2 rotate-[-3deg] rounded-sd-sm opacity-0 shadow-sd transition-[opacity,transform,clip-path] duration-150 ease-sd group-hover/r:duration-sd-base motion-reduce:translate-y-0 motion-reduce:rotate-0 [clip-path:inset(100%_0_0_0_round_12px)] group-hover/r:translate-y-0 group-hover/r:rotate-0 group-hover/r:opacity-100 group-hover/r:[clip-path:inset(0_0_0_0_round_12px)] [@media(hover:hover)]:block"
      />
    </span>
  );
}

export function Portfolio() {
  const { t } = useIdioma();
  const [aceso, setFoco] = useState(null);
  const nichos = { setFoco };
  const sub = t.portfolio.subtitulo;

  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className={secao}>
      <header className={cabecalhoSecao}>
        <span className={rotulo}>{t.portfolio.rotulo}</span>
        <h2 id="projetos-titulo" className="font-display text-sd-h2">
          {t.portfolio.h2Antes}
          <span className="text-sd-esmeralda">{t.portfolio.h2Destaque}</span>
          {t.portfolio.h2Depois}
        </h2>
        {t.portfolio.h3 && <h3 className="font-display text-sd-h4">{t.portfolio.h3}</h3>}
        <p className={textoApoio}>
          {sub.prefixo}
          <Revela id="caepro" nicho="cafe" {...nichos}>{sub.cafe}</Revela>
          {sub.sep1}
          <Revela id="docetempero" nicho="padaria" {...nichos}>{sub.padaria}</Revela>
          {sub.sep2}
          <Revela id="hauer" nicho="clinica" {...nichos}>{sub.clinica}</Revela>
          {sub.sufixo}
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {projetos.map((p) => {
          // Nicho em foco: os cards dele ganham um brilho Verde Aceso atrás; os outros recuam.
          const brilha = aceso && p.nicho === aceso;
          const estado = aceso && !brilha ? 'opacity-40' : '';
          return (
            <li key={p.id} data-nicho={p.nicho} className={`relative isolate min-w-0 before:absolute before:-inset-3 before:-z-10 before:rounded-[28px] before:bg-[radial-gradient(closest-side,rgba(16,185,129,.45),rgba(16,185,129,0))] before:blur-xl before:transition-opacity before:duration-sd-slow before:ease-sd ${brilha ? 'before:opacity-100' : 'before:opacity-0'}`}>
              <article className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-sd-md bg-white shadow-[inset_0_0_0_1px_var(--sd-linha)] transition-[transform,box-shadow,opacity] duration-sd-base ease-sd hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1px_var(--sd-linha),var(--sd-shadow)] active:translate-y-0 ${estado} has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-[3px] has-[a:focus-visible]:outline-sd-foco motion-reduce:hover:translate-y-0`}>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-sd-linha bg-sd-pedra">
                  <img
                    src={`/telas/${p.id}-desk.jpg`}
                    alt={t.portfolio.altDesktop(p.nome)}
                    width="960"
                    height="600"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top transition-transform duration-sd-slow ease-sd group-hover:scale-[1.03] group-hover:duration-sd-foto"
                  />
                  {/* Micro animação: o celular espia no canto e sobe no hover/foco. */}
                  {/* No Café & Prosa, este é o ponto de chegada do celular que vem das decisões (viagem.card). */}
                  <div ref={p.id === 'caepro' ? viagem.card : undefined} className="absolute bottom-0 right-4 w-[24%] translate-y-[52%] transition-transform duration-sd-slow ease-sd group-hover:translate-y-[10%] group-hover:duration-sd-foto group-has-[a:focus-visible]:translate-y-[10%]">
                    <MockupCelular src={`/telas/${p.id}-mob.jpg`} alt={t.portfolio.altMobile(p.nome)} className="!rounded-[18px] !p-1 [&>div]:!rounded-[14px] [&>div]:before:hidden" />
                  </div>
                </div>
                <div className="grid justify-items-start gap-2.5 px-6 pb-6 pt-5">
                  <Selo />
                  <h3 className="font-display text-sd-h3">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 focus-visible:outline-none">
                      {p.nome}
                      <span className="sr-only">{t.portfolio.novaAbaSrOnly}</span>
                    </a>
                  </h3>
                  <p className="font-body text-sm font-medium text-sd-cinza">{t.portfolio.contextos[p.id]}</p>
                  <span aria-hidden="true" className="inline-flex items-center gap-1 font-body text-sm font-bold text-sd-esmeralda underline decoration-[1.5px] underline-offset-[5px] transition-[text-decoration-thickness] duration-sd-fast group-hover:decoration-[3px]">
                    {t.portfolio.verProjeto}
                    <ArrowUpRight className="size-4 transition-transform duration-sd-fast ease-sd group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
