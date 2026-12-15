import { useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useIdioma } from '../../i18n/IdiomaContext';
import { Selo } from '../ui/Mockup';
import { btnPrincipal, rotulo, textoApoio } from '../ui/estilos';
import { buildWhatsAppUrl } from '../../config';
import { entrar } from '../../lib/curvas';
import { viagem } from '../../lib/viagem';

// Como um site é feito, em quatro decisões. O celular desta cena é o mesmo da abertura (CelularViajante.jsx):
// aqui fica só a vaga dele; o texto entra quando ele termina de chegar.
export function Decisoes() {
  return useReducedMotion() ? <DecisoesParadas /> : <DecisoesRolando />;
}

function DecisoesRolando() {
  const { idioma, t } = useIdioma();
  const decisoes = t.decisoes.itens;
  const secao = viagem.decisoes;
  const { scrollYProgress: p } = useScroll({ target: secao, offset: ['start start', 'end end'] });
  const { scrollYProgress: entrada } = useScroll({ target: secao, offset: ['start end', 'start start'] });
  const { scrollYProgress: saida } = useScroll({ target: secao, offset: ['end end', 'end start'] });
  const [atual, setAtual] = useState(0);
  const [pronto, setPronto] = useState(false);
  useMotionValueEvent(p, 'change', (v) => setAtual(Math.min(decisoes.length - 1, Math.max(0, Math.floor(v * decisoes.length)))));
  useMotionValueEvent(entrada, 'change', (v) => setPronto(v >= 0.98));
  const legendaFica = useTransform(saida, [0, 0.12], [1, 0]); // a legenda sai junto com o celular
  const d = decisoes[atual];
  const ultima = atual === decisoes.length - 1;

  return (
    <section ref={secao} id="decisoes" aria-labelledby="decisoes-titulo" className="relative h-[440vh]">
      <h2 id="decisoes-titulo" className="sr-only">{t.decisoes.tituloSrOnly}</h2>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="mx-auto grid h-full max-w-[1200px] content-center gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-10">
          <div className="grid max-w-[560px] content-start gap-4 lg:gap-6">
            <div className="flex items-center gap-4">
              <span className={rotulo}>
                {t.decisoes.prefixoContador} {String(atual + 1).padStart(2, '0')} / {String(decisoes.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="flex flex-1 gap-1.5">
                {decisoes.map((_, i) => <Barra key={i} p={p} i={i} total={decisoes.length} />)}
              </span>
            </div>
            <Titulo key={`${idioma}-${atual}`} texto={d.titulo} pronto={pronto} />
            <motion.p
              key={`${idioma}-t${atual}`}
              initial={{ opacity: 0, y: 8 }}
              animate={pronto ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.28, delay: pronto ? 0.06 : 0, ease: [0.16, 1, 0.3, 1] }}
              className={textoApoio}
            >
              {d.texto}
            </motion.p>
            <div className={`transition-[opacity,transform] duration-sd-base ease-sd ${ultima ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}>
              <a href={buildWhatsAppUrl(undefined, idioma)} target="_blank" rel="noopener noreferrer" className={btnPrincipal} tabIndex={ultima ? 0 : -1}>
                {t.decisoes.cta} <ArrowRight className="size-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="m-0 grid justify-items-center gap-3">
            <div
              ref={viagem.vaga}
              role="img"
              aria-label={t.decisoes.celularAria}
              className="h-[min(50svh,600px)] [aspect-ratio:406/860] lg:h-[min(76svh,640px)]"
            />
            <motion.div style={{ opacity: legendaFica }}>
              <motion.figcaption
                initial={false}
                animate={pronto ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.28, delay: pronto ? 0.12 : 0, ease: entrar }}
                className="flex items-center gap-2 font-body text-sm font-medium text-sd-cinza"
              >
                <Selo /> Café &amp; Prosa
              </motion.figcaption>
            </motion.div>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Barra({ p, i, total }) {
  const scaleX = useTransform(p, [i / total, (i + 1) / total], [0, 1]);
  return (
    <span className="h-[3px] flex-1 overflow-hidden rounded-full bg-sd-linha">
      <motion.span style={{ scaleX }} className="block h-full origin-left bg-sd-esmeralda" />
    </span>
  );
}

// Cada palavra sobe da sua máscara; o atraso cresce um pouco mais devagar no fim (sem metrônomo).
// Antes de o celular chegar (pronto = false) as palavras ficam abaixo da máscara.
function Titulo({ texto, pronto }) {
  return (
    <p className="font-display text-[clamp(30px,3.6vw,54px)] font-extrabold leading-[1.02] tracking-[-.045em] text-sd-tinta [text-wrap:balance]" aria-live="polite">
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {texto.split(' ').map((palavra, w) => (
          <span key={w} className="inline-block overflow-hidden align-top px-[.06em] -mx-[.06em] pb-[.12em] -mb-[.12em]">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: pronto ? '0%' : '110%' }}
              transition={{ duration: 0.45, delay: pronto ? 0.04 * w ** 0.92 : 0, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              {palavra}
            </motion.span>
            {'\u00A0'}
          </span>
        ))}
      </span>
    </p>
  );
}

function DecisoesParadas() {
  const { idioma, t } = useIdioma();
  const decisoes = t.decisoes.itens;

  return (
    <section id="decisoes" aria-labelledby="decisoes-titulo" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <h2 id="decisoes-titulo" className="mb-8 font-display text-sd-h2">{t.decisoes.tituloParado}</h2>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {decisoes.map((d, i) => (
          <li key={`${idioma}-${i}`} className="grid content-start gap-2 rounded-sd-md bg-sd-pedra p-6">
            <span className={rotulo}>{t.decisoes.prefixoContador} {String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-display text-sd-h4">{d.titulo}</h3>
            <p className="font-body text-base text-sd-cinza">{d.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
