import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useIdioma } from '../../i18n/IdiomaContext';
import { rotulo, textoApoio } from '../ui/estilos';
import { Processo } from './Processo';
import { moverNaTela } from '../../lib/curvas';

// O processo num disco que gira com a rolagem: a etapa ativa para no ponteiro (3 horas).
const PASSO = 24; // graus entre etapas
const ENTRADA = [0, 0.18, 0.32, 0.43, 0.57, 0.68, 0.82, 1];
const GIRO = [0, 0, -1, -1, -2, -2, -3, -3].map((k) => k * PASSO);
const RISCOS = Array.from({ length: 72 }, (_, i) => i * 5);

export function ProcessoDisco() {
  return useReducedMotion() ? <Processo /> : <Disco />;
}

function Disco() {
  const { t } = useIdioma();
  const etapas = t.processo.etapas;
  const secao = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: secao, offset: ['start start', 'end end'] });
  const giro = useTransform(p, ENTRADA, GIRO, { ease: moverNaTela });
  const contraGiro = useTransform(() => -giro.get());
  const [atual, setAtual] = useState(0);
  useMotionValueEvent(giro, 'change', (g) => {
    const i = Math.min(etapas.length - 1, Math.max(0, Math.round(-g / PASSO)));
    if (i !== atual) setAtual(i);
  });
  const e = etapas[atual];

  return (
    <section ref={secao} id="processo" aria-labelledby="processo-titulo" className="relative h-[340vh] bg-sd-pedra">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Disco: a borda direita (o ponteiro) fica em 52vw no celular e 40vw no computador; o centro fica fora da tela. */}
        <div
          aria-hidden="true"
          className="absolute left-[calc(52vw_-_var(--r)*2)] top-[calc(30svh_-_var(--r))] size-[calc(var(--r)*2)] [--r:78vw] lg:left-[calc(40vw_-_var(--r)*2)] lg:top-[calc(50svh_-_var(--r))] lg:[--r:min(52svh,440px)]"
        >
          <motion.div style={{ rotate: giro }} className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1.5px_var(--sd-linha)]">
            <svg viewBox="0 0 200 200" className="absolute inset-0 size-full">
              {RISCOS.map((a) => (
                <line key={a} x1="196" y1="100" x2={a % 15 === 0 ? 190 : 193} y2="100" stroke="var(--sd-borda-campo)" strokeWidth=".5" transform={`rotate(${a} 100 100)`} />
              ))}
            </svg>
            {etapas.map((et, i) => (
              <div key={et.id} className="absolute left-1/2 top-1/2 size-0" style={{ transform: `rotate(${i * PASSO}deg) translateX(calc(var(--r) - 1.6em))` }}>
                {/* Centraliza no ponto; dentro, desfaz o giro do disco e o ângulo da etapa para o número ficar em pé. */}
                <span className="absolute -translate-x-1/2 -translate-y-1/2">
                  <motion.span style={{ rotate: contraGiro }} className="block">
                    <span
                      className={`block font-display text-[clamp(40px,5vw,64px)] font-extrabold leading-none tracking-[-.045em] transition-[color,transform] duration-sd-slow ease-sd ${i === atual ? 'text-sd-esmeralda' : 'text-sd-borda-campo'}`}
                      // tamanho fixo e escala (na GPU) no lugar de animar font-size
                      style={{ transform: `rotate(${-i * PASSO}deg) scale(${i === atual ? 1 : 0.55})` }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </motion.span>
                </span>
              </div>
            ))}
          </motion.div>
          <span className="absolute right-[-14px] top-1/2 h-[1.5px] w-6 -translate-y-1/2 bg-sd-esmeralda" />
        </div>

        <div className="mx-auto grid h-full max-w-[1200px] content-end px-5 pb-[8svh] sm:px-8 lg:grid-cols-[42%_1fr] lg:content-center lg:px-10 lg:pb-0">
          <div className="relative isolate grid content-start gap-8 before:absolute before:-inset-x-5 before:-bottom-[8svh] before:-top-20 before:-z-10 before:bg-[linear-gradient(to_bottom,transparent,var(--sd-pedra)_5rem)] sm:before:-inset-x-8 lg:col-start-2 lg:before:hidden">
            <header className="grid gap-4">
              <span className={rotulo}>{t.processo.rotulo}</span>
              <h2 id="processo-titulo" className="font-display text-sd-h2">
                {t.processo.h2Antes}
                <span className="text-sd-esmeralda">{t.processo.h2Destaque}</span>
                {t.processo.h2Depois}
              </h2>
            </header>
            <motion.div
              key={atual}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-2 border-l-2 border-sd-esmeralda pl-5"
              aria-live="polite"
            >
              <span className={rotulo}>
                {t.processo.etapaContador(String(atual + 1).padStart(2, '0'), String(etapas.length).padStart(2, '0'))}
              </span>
              <h3 className="font-display text-sd-h3">{e.titulo}</h3>
              <p className={textoApoio}>{e.texto}</p>
            </motion.div>
            {/* A lista inteira continua no documento para leitor de tela e busca. */}
            <ol className="sr-only">
              {etapas.map((et) => <li key={et.id}>{et.titulo}: {et.texto}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
