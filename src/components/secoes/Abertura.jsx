import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useIdioma } from '../../i18n/IdiomaContext';
import { MockupCelular } from '../ui/Mockup';
import { Interruptor } from '../ui/Interruptor';
import { btnPrincipal, btnSecundario, textoApoio } from '../ui/estilos';
import { rolarAte } from '../../lib/rolagem';
import { entrar, moverNaTela, passeio } from '../../lib/curvas';
import { viagem } from '../../lib/viagem';
import { ACENDE } from './roteiro';

// Roteiro da rolagem (0 a 1 dentro da seção):
// 0–.16 noite · .16 a tela do celular acende (L8) · .18–.62 a luz se espalha em pixels a partir do celular
// · .60–.80 o título sobe das máscaras e o celular vai para o lado · .80–1 pausa com tudo aceso.
// O celular em si é o CelularViajante.jsx: aqui fica só a vaga dele, que esta cena move.
const LUZ = [0.18, 0.62];
const mascara = 'inline-block overflow-hidden align-top px-[.12em] -mx-[.12em] pt-[.12em] -mt-[.12em] pb-[.16em] -mb-[.16em]';

export function Abertura() {
  const reduz = useReducedMotion();
  const largo = useLargo();
  if (reduz) return <AberturaParada />;
  // key: as distâncias do celular mudam entre celular e computador, então o palco remonta.
  return <Palco key={largo ? 'largo' : 'estreito'} largo={largo} />;
}

function useLargo() {
  const [largo, setLargo] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 1024px)');
    const trocar = () => setLargo(m.matches);
    m.addEventListener('change', trocar);
    return () => m.removeEventListener('change', trocar);
  }, []);
  return largo;
}

function Palco({ largo }) {
  const { idioma, t } = useIdioma();
  const palavras = t.abertura.palavras;
  const secao = viagem.abertura;
  const celular = viagem.hero;
  const { scrollYProgress: p } = useScroll({ target: secao, offset: ['start start', 'end end'] });
  const luz = useTransform(p, LUZ, [0, 1.08]);

  const [acesa, setAcesa] = useState(false);
  const acesaAgora = useRef(false);
  useMotionValueEvent(p, 'change', (v) => {
    const agora = v >= ACENDE;
    if (agora === acesaAgora.current) return;
    acesaAgora.current = agora;
    setAcesa(agora);
  });

  const noiteOpacidade = useTransform(p, [0.04, 0.16], [1, 0]);
  const noiteY = useTransform(p, [0.04, 0.16], [0, -20]);
  const mover = { ease: moverNaTela };
  const celX = useTransform(p, [0.6, 0.8], largo ? ['0%', '150%'] : ['0%', '0%'], mover);
  // No celular ele desce até logo abaixo dos botões: a distância é medida, porque a altura do texto
  // e a do celular mudam com a tela (no Instagram a tela é mais baixa).
  const texto = useRef(null);
  const vagaCel = useRef(null);
  const desce = useMotionValue(0);
  useEffect(() => {
    if (largo) return;
    const medir = () => desce.set(Math.max(0, texto.current.offsetTop + texto.current.offsetHeight + 28 - vagaCel.current.offsetTop));
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(texto.current);
    obs.observe(vagaCel.current);
    return () => obs.disconnect();
  }, [largo, desce]);
  const celYLargo = useTransform(p, [0.6, 0.8], ['0%', '-4%'], mover);
  const avanco = useTransform(p, [0.6, 0.8], [0, 1], mover);
  const celYEstreito = useTransform(() => avanco.get() * desce.get());
  const celY = largo ? celYLargo : celYEstreito;
  const apoioOpacidade = useTransform(p, [0.72, 0.8], [0, 1]);
  const apoioY = useTransform(p, [0.72, 0.8], [12, 0]);
  const apoioToque = useTransform(() => (p.get() > 0.74 ? 'auto' : 'none'));
  const celEscala = useTransform(p, [0.6, 0.8], largo ? [1, 1.12] : [1, 1], mover);
  // o interruptor sai antes da luz chegar nele (sobre o claro ele some)
  const chaveOpacidade = useTransform(p, [0.28, 0.36], [1, 0]);
  const chaveToque = useTransform(() => (p.get() < 0.32 ? 'auto' : 'none'));

  // O interruptor leva a rolagem até o ponto aceso (ou de volta ao escuro), devagar o bastante
  // para ver a tela acender e a luz se espalhar.
  const ligar = (v) => {
    const s = secao.current;
    rolarAte(s.offsetTop + (v ? 0.84 : 0) * (s.offsetHeight - window.innerHeight), { duration: v ? 4 : 2.4, easing: passeio });
  };

  return (
    <section ref={secao} id="inicio" aria-labelledby="hero-titulo" className="relative h-[320vh] bg-sd-noite">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Pixels luz={luz} origem={celular} />

        <motion.div
          style={{ opacity: noiteOpacidade, y: noiteY }}
          className="absolute inset-x-0 top-[max(96px,12svh)] grid justify-items-center gap-4 px-5 text-center"
        >
          <span className="font-body text-xs font-bold uppercase leading-none tracking-[.14em] text-sd-apoio-noite">
            {t.abertura.eyebrowEscuro}
          </span>
          <p className="font-display text-sd-h2 text-sd-claro">{t.abertura.tituloEscuro}</p>
        </motion.div>

        <div ref={vagaCel} className={`pointer-events-none absolute inset-x-0 flex justify-center ${largo ? 'top-[30svh]' : 'top-[34svh]'}`}>
          <motion.div
            ref={celular}
            role="img"
            aria-label={t.abertura.celularAria}
            style={{ x: celX, y: celY, scale: celEscala }}
            className="w-[min(240px,52vw,calc((66svh_-_88px)*.472))] [aspect-ratio:406/860] lg:w-[min(240px,52vw)]"
          />
        </div>

        <div className="absolute inset-0 mx-auto flex max-w-[1200px] items-start px-5 pt-[max(96px,12svh)] sm:px-8 lg:items-center lg:px-10 lg:pt-0">
          <div ref={texto} className="grid max-w-[600px] justify-items-start gap-6">
            <h1 id="hero-titulo" className="font-display text-sd-h1 text-sd-tinta">
              {palavras.map(([palavra, de], i) => (
                <span key={`${idioma}-${i}`}>
                  <Palavra p={p} de={de} destaque={i === palavras.length - 1}>{palavra}</Palavra>{' '}
                </span>
              ))}
            </h1>
            <motion.div style={{ opacity: apoioOpacidade, y: apoioY, pointerEvents: apoioToque }} className="grid justify-items-start gap-6">
              <p className={textoApoio}>{t.abertura.textoHero}</p>
              <div className="flex w-full flex-wrap gap-3 [&>*]:flex-1 sm:[&>*]:flex-none">
                <a href="#diagnostico" className={btnPrincipal}>
                  {t.abertura.ctaPrincipal} <ArrowRight className="size-[18px]" aria-hidden="true" />
                </a>
                <a href="#projetos" className={btnSecundario}>{t.abertura.ctaSecundario}</a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div style={{ opacity: chaveOpacidade, pointerEvents: chaveToque }} className="sd-noite absolute inset-x-0 bottom-[max(20px,4svh)] flex justify-center">
          <Interruptor ligado={acesa} onChange={ligar} className="text-sd-claro" />
        </motion.div>
      </div>
    </section>
  );
}

function Palavra({ p, de, destaque, children }) {
  const y = useTransform(p, [de, de + 0.09], ['115%', '0%'], { ease: entrar });
  return (
    <span className={mascara}>
      <motion.span style={{ y }} className={`inline-block ${destaque ? 'text-sd-esmeralda' : ''}`}>{children}</motion.span>
    </span>
  );
}

// A luz em pixels: cada quadrado acende quando a rolagem passa do seu limiar, que cresce com a distância
// até o celular (mais um sorteio fixo, para a borda ficar irregular). A borda da luz é Verde Aceso.
function Pixels({ luz, origem }) {
  const tela = useRef(null);
  const grade = useRef(null);

  const desenhar = (v) => {
    const g = grade.current;
    if (!g) return;
    const { ctx, w, h, lado, xs, ys, ts, ordem, marfim, aceso } = g;
    ctx.clearRect(0, 0, w, h);
    let i = 0;
    ctx.fillStyle = marfim;
    for (; i < ordem.length; i++) {
      const k = ordem[i];
      if (ts[k] >= v - 0.035) break;
      ctx.fillRect(xs[k], ys[k], lado, lado);
    }
    ctx.fillStyle = aceso;
    for (; i < ordem.length; i++) {
      const k = ordem[i];
      if (ts[k] >= v) break;
      ctx.fillRect(xs[k] + 1, ys[k] + 1, lado - 2, lado - 2);
    }
  };

  useEffect(() => {
    const canvas = tela.current;
    const ctx = canvas.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const montar = () => {
      const { width: w, height: h } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const lado = w < 640 ? 10 : 14;
      const cols = Math.ceil(w / lado);
      const linhas = Math.ceil(h / lado);
      const r = origem.current.getBoundingClientRect();
      const c = canvas.getBoundingClientRect();
      const ox = r.left + r.width / 2 - c.left;
      const oy = r.top + r.height * 0.4 - c.top;
      const max = Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy));
      const n = cols * linhas;
      const xs = new Float32Array(n);
      const ys = new Float32Array(n);
      const ts = new Float32Array(n);
      let semente = 7;
      for (let k = 0; k < n; k++) {
        xs[k] = (k % cols) * lado;
        ys[k] = Math.floor(k / cols) * lado;
        semente = (semente * 16807) % 2147483647;
        ts[k] = (0.8 * Math.hypot(xs[k] - ox, ys[k] - oy)) / max + 0.2 * (semente / 2147483647);
      }
      const ordem = Array.from({ length: n }, (_, k) => k).sort((a, b) => ts[a] - ts[b]);
      grade.current = {
        ctx, w, h, lado, xs, ys, ts, ordem,
        marfim: css.getPropertyValue('--sd-marfim').trim(),
        aceso: css.getPropertyValue('--sd-aceso').trim(),
      };
      desenhar(luz.get());
    };
    montar();
    const obs = new ResizeObserver(montar);
    obs.observe(canvas);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(luz, 'change', desenhar);

  return <canvas ref={tela} aria-hidden="true" className="absolute inset-0 size-full" />;
}

// Movimento reduzido: o hero já aceso, parado.
function AberturaParada() {
  const { t } = useIdioma();

  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:px-10 lg:pb-24 lg:pt-[72px]">
      <div className="grid justify-items-start gap-6">
        <h1 id="hero-titulo" className="font-display text-sd-h1">
          {t.abertura.h1ParadoAntes}
          <span className="text-sd-esmeralda">{t.abertura.h1ParadoDestaque}</span>
          {t.abertura.h1ParadoDepois}
        </h1>
        <p className={textoApoio}>{t.abertura.textoHero}</p>
        <div className="flex w-full flex-wrap gap-3 [&>*]:flex-1 sm:[&>*]:flex-none">
          <a href="#diagnostico" className={btnPrincipal}>
            {t.abertura.ctaPrincipal} <ArrowRight className="size-[18px]" aria-hidden="true" />
          </a>
          <a href="#projetos" className={btnSecundario}>{t.abertura.ctaSecundario}</a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[240px]">
        <MockupCelular src="/telas/caepro-mob.jpg" alt={t.abertura.celularAria} />
      </div>
    </section>
  );
}
