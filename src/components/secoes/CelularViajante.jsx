import { useEffect, useRef, useState } from 'react';
import { frame, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SendHorizontal } from 'lucide-react';
import { useIdioma } from '../../i18n/IdiomaContext';
import { entrar, moverNaTela } from '../../lib/curvas';
import { viagem } from '../../lib/viagem';
import { ACENDE, PASSOS, cursorX, cursorY, fitaY } from './roteiro';

// Um celular só, da abertura ao portfólio. As seções têm vagas vazias (viagem.hero, viagem.vaga, viagem.card)
// e este celular, fixo na tela, segue a vaga da cena atual. Entre uma cena e outra ele viaja de uma vaga
// à próxima dando uma volta inteira; de costas, a tela troca sem ninguém ver.
// Com movimento reduzido ele não existe: as seções mostram as versões paradas.
export function CelularViajante() {
  return useReducedMotion() ? null : <Viajante />;
}

const limitar = (v) => Math.min(1, Math.max(0, v));
const misturar = (a, b, t) => a + (b - a) * t;

function Viajante() {
  const { idioma, t } = useIdioma();
  const decisoes = t.decisoes.itens;
  const mensagem = t.whatsappMessage;
  const recorte = useRef(null);
  const caixa = useRef(null);
  const frente = useRef(null);
  const verso = useRef(null);
  const tela = useRef(null);
  const entalhe = useRef(null);
  const atualizarRef = useRef(null);
  const t1 = useMotionValue(0); // abertura → decisões
  const t2 = useMotionValue(0); // decisões → card do portfólio
  const giro = useMotionValue(0);

  const { scrollY } = useScroll();
  const { scrollYProgress: pa } = useScroll({ target: viagem.abertura, offset: ['start start', 'end end'] });
  const { scrollYProgress: pd } = useScroll({ target: viagem.decisoes, offset: ['start start', 'end end'] });

  // Abertura: a tela acende em ACENDE; o L8 pisca só na primeira vez.
  const [acesa, setAcesa] = useState(false);
  const [piscou, setPiscou] = useState(false);
  useMotionValueEvent(pa, 'change', (v) => setAcesa(v >= ACENDE));

  // Decisões: a fita rola, o cursor aponta e a conversa abre.
  const [atual, setAtual] = useState(0);
  useMotionValueEvent(pd, 'change', (v) => setAtual(Math.min(decisoes.length - 1, Math.max(0, Math.floor(v * decisoes.length)))));
  const mover = { ease: moverNaTela };
  const yFita = useTransform(pd, PASSOS, fitaY, mover);
  const cx = useTransform(pd, PASSOS, cursorX, mover);
  const cy = useTransform(pd, PASSOS, cursorY, mover);
  const conversaY = useTransform(pd, [0.69, 0.81], ['100%', '0%']);
  const progressoTexto = useTransform(pd, [0.8, 0.92], [0, 1]);
  // A página inicial fica por cima na abertura e quando o celular chega ao card; troca na metade da volta (de costas).
  const vitrine = useTransform(() => (t1.get() < 0.5 || t2.get() >= 0.5 ? 1 : 0));
  const cursor = useTransform(() => Math.min(limitar((t1.get() - 0.85) / 0.15), 1 - limitar(t2.get() / 0.12)));

  useEffect(() => {
    const atualizar = () => {
      const el = caixa.current;
      const { hero, vaga, card, abertura, decisoes: secDec } = Object.fromEntries(Object.entries(viagem).map(([k, r]) => [k, r.current]));
      if (!el || !hero || !vaga || !card || !abertura || !secDec) return;
      const W = vaga.offsetWidth;
      const H = vaga.offsetHeight;
      if (!W) return;
      el.style.width = `${W}px`;
      el.style.height = `${H}px`;

      // Trechos da rolagem: t1 nos 100vh entre o fim da abertura e o começo das decisões;
      // t2 do fim das decisões até a foto do card chegar a 30% da altura da tela.
      const y = window.scrollY;
      const ih = window.innerHeight;
      const sAb = abertura.offsetTop + abertura.offsetHeight - ih;
      const sDe = secDec.offsetTop;
      const sFim = sDe + secDec.offsetHeight - ih;
      const foto = card.parentElement.getBoundingClientRect();
      const sCard = Math.max(sFim + ih * 0.4, y + foto.top - ih * 0.3);
      const p1 = limitar((y - sAb) / (sDe - sAb));
      const p2 = limitar((y - sFim) / (sCard - sFim));
      const e1 = moverNaTela(p1);
      const e2 = moverNaTela(p2);

      const [a, b, e] = p2 > 0 ? [vaga, card, e2] : [hero, vaga, e1];
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const s = misturar(ra.width, rb.width, e) / W;
      el.style.transform = `translate3d(${misturar(ra.left, rb.left, e)}px, ${misturar(ra.top, rb.top, e)}px, 0) scale(${s})`;

      // Chegando ao card, a moldura vira a do celular pequeno do card (cantos maiores, sem entalhe).
      const m = p2 > 0 ? e2 : 0;
      const raio = `${misturar(34, 18 / s, m)}px`;
      frente.current.style.borderRadius = raio;
      verso.current.style.borderRadius = raio;
      tela.current.style.borderRadius = `${misturar(26, 14 / s, m)}px`;
      entalhe.current.style.opacity = String(1 - m);

      // A parte de baixo do celular pequeno fica escondida pela foto do card: corta o que passar dela.
      const vw = document.documentElement.clientWidth;
      recorte.current.style.clipPath =
        p2 > 0 && foto.bottom < ih
          ? `polygon(0 0, ${vw}px 0, ${vw}px ${ih}px, ${foto.right}px ${ih}px, ${foto.right}px ${foto.bottom}px, ${foto.left}px ${foto.bottom}px, ${foto.left}px ${ih}px, 0 ${ih}px)`
          : 'none';

      // Chegou: entrega para o celular do próprio card (que responde ao hover).
      const chegou = p2 >= 1;
      el.style.visibility = chegou ? 'hidden' : '';
      card.style.visibility = chegou ? '' : 'hidden';

      giro.set(360 * (e1 + e2));
      t1.set(p1);
      t2.set(p2);
    };

    atualizarRef.current = atualizar;
    const agendar = () => frame.postRender(atualizar); // depois que as vagas receberam o transform do quadro
    agendar();
    const obs = new ResizeObserver(agendar);
    obs.observe(document.body);
    window.addEventListener('resize', agendar);
    const sair = scrollY.on('change', agendar);
    return () => {
      atualizarRef.current = null;
      obs.disconnect();
      window.removeEventListener('resize', agendar);
      sair();
      if (viagem.card.current) viagem.card.current.style.visibility = '';
    };
  }, [scrollY, giro, t1, t2]);

  useEffect(() => {
    if (atualizarRef.current) {
      frame.postRender(atualizarRef.current);
    }
  }, [idioma]);

  return (
    <div ref={recorte} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20">
      <div ref={caixa} className="absolute left-0 top-0 origin-top-left [perspective:1600px]">
        <motion.div style={{ rotateY: giro }} className="relative size-full [transform-style:preserve-3d]">
          <div
            ref={frente}
            className={`absolute inset-0 rounded-[34px] bg-sd-tinta p-2 [backface-visibility:hidden] ${acesa ? 'shadow-sd' : 'shadow-[inset_0_0_0_1px_var(--sd-trilho)]'}`}
          >
            <div ref={tela} className="relative h-full overflow-hidden rounded-[26px] bg-[#1c140f]">
              <div
                onAnimationEnd={(e) => e.target === e.currentTarget && setPiscou(true)}
                className={`absolute inset-0 transition-[filter] duration-sd-slow ease-sd ${acesa ? (piscou ? '' : 'animate-sd-acender') : 'brightness-[.28] grayscale'}`}
              >
                <motion.img src="/telas/caepro-fita.jpg" alt="" width="382" height="2532" style={{ y: yFita }} className="absolute inset-x-0 top-0 w-full" />
                <motion.div style={{ y: conversaY }} className="absolute inset-0">
                  <Conversa progresso={progressoTexto} mensagem={mensagem} />
                </motion.div>
                <motion.img src="/telas/caepro-mob.jpg" alt="" width="390" height="844" style={{ opacity: vitrine }} className="absolute inset-0 size-full object-cover object-top" />
              </div>
              <span ref={entalhe} className="absolute left-1/2 top-2 z-20 h-4 w-[34%] -translate-x-1/2 rounded-full bg-sd-tinta" />
              <motion.div style={{ x: cx, y: cy, opacity: cursor }} className="absolute inset-0 z-20">
                <Cursor marca={decisoes[atual].marca} acima={atual === decisoes.length - 1} />
              </motion.div>
            </div>
          </div>
          <div
            ref={verso}
            className="absolute inset-0 grid place-items-center rounded-[34px] bg-sd-tinta shadow-sd [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <img src="/marca/simbolo-noturno.svg" alt="" width="28" height="28" className="w-1/4 opacity-90" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Cursor({ marca, acima }) {
  return (
    // A ponta da seta fica no ponto; as etiquetas vão à esquerda para não cortar na borda da tela
    // (no celular, que é estreito, ficam sob a seta) e sobem no botão de enviar, que fica no pé da tela.
    <span className="absolute left-0 top-0">
      <svg width="18" height="20" viewBox="0 0 18 20" className="absolute right-0 top-0 -scale-x-100 drop-shadow-[0_2px_4px_rgba(0,0,0,.35)]">
        <path d="M1 1l15 8-7 2-3 7z" fill="#0F766E" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span className={`absolute -right-4 grid justify-items-end gap-0.5 sm:right-3 ${acima ? 'bottom-1' : 'top-5 sm:top-4'}`}>
        <span className="whitespace-nowrap rounded-full bg-sd-esmeralda px-1.5 py-[3px] font-body text-[9px] font-bold sm:px-2 sm:py-1 sm:text-[10px] leading-none text-white">Sobral Digital</span>
        <motion.span
          key={marca}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-nowrap rounded-full bg-white px-1.5 py-[3px] font-body text-[9px] font-semibold sm:px-2 sm:py-1 sm:text-[10px] leading-none text-sd-tinta shadow-sd"
        >
          {marca}
        </motion.span>
      </span>
    </span>
  );
}

// A conversa que abre no fim: a mensagem real do nosso WhatsApp, digitada pela rolagem.
function Conversa({ progresso, mensagem }) {
  const [texto, setTexto] = useState(() => mensagem.slice(0, Math.round(progresso.get() * mensagem.length)));

  useEffect(() => {
    setTexto(mensagem.slice(0, Math.round(progresso.get() * mensagem.length)));
  }, [mensagem, progresso]);

  useMotionValueEvent(progresso, 'change', (v) => {
    setTexto(mensagem.slice(0, Math.round(v * mensagem.length)));
  });

  const completa = texto.length === mensagem.length;

  return (
    <div className="flex h-full flex-col bg-sd-pedra">
      <div className="flex items-center gap-2 bg-sd-tinta px-3 pb-3 pt-9 sm:gap-2.5 sm:px-4 text-white">
        <img src="/marca/simbolo-noturno.svg" alt="" width="28" height="28" className="size-6 flex-none rounded-full bg-sd-noite p-1 sm:size-7" />
        <span className="font-body text-xs font-bold leading-tight sm:text-sm">Sobral Digital</span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 p-3">
        {/* a mensagem sai do campo de texto: nasce do canto de baixo, à direita */}
        {completa && (
          <motion.span
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2, ease: entrar }}
            className="max-w-[85%] origin-bottom-right self-end rounded-[14px] rounded-br-[4px] bg-sd-esmeralda px-2.5 py-1.5 font-body text-[11px] leading-snug sm:px-3 sm:py-2 sm:text-[13px] text-white"
          >
            {mensagem}
          </motion.span>
        )}
      </div>
      <div className="flex items-center gap-2 border-t border-sd-linha bg-white p-2.5">
        <span className="min-h-9 flex-1 rounded-full bg-sd-marfim px-3 py-2 font-body text-[13px] leading-5 text-sd-tinta">
          {completa ? '' : texto}
          <span className="ml-px inline-block h-4 w-px translate-y-[3px] animate-sd-piscar bg-sd-tinta" />
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-sd-esmeralda text-white">
          <SendHorizontal className="size-4" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
