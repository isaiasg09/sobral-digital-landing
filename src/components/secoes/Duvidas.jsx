import { cabecalhoSecao, rotulo, secao } from '../ui/estilos';

// Pergunta de prazo fica de fora até o prazo ser definido (design system usa "[prazo a definir]").
const faq = [
  { pergunta: 'Quanto custa um site?', resposta: 'O investimento é definido depois do diagnóstico gratuito, porque depende do que o seu negócio precisa.' },
  { pergunta: 'O botão de WhatsApp responde sozinho?', resposta: 'Não. Ele abre uma conversa com a sua equipe, e quem responde são vocês. Nada de robô.' },
  { pergunta: 'Funciona bem no celular?', resposta: 'Sim. A página é pensada primeiro para a tela do celular, onde a maioria dos clientes procura.' },
  { pergunta: 'Preciso ter as fotos e os textos prontos?', resposta: 'Ajuda, mas não precisa estar tudo pronto. No diagnóstico combinamos o que você já tem e o que falta.' },
];

export function Duvidas() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className={secao}>
      <header className={cabecalhoSecao}>
        <span className={rotulo}>Dúvidas</span>
        <h2 id="duvidas-titulo" className="font-display text-sd-h2">
          Perguntas de quem tem <span className="text-sd-esmeralda">loja</span>.
        </h2>
      </header>
      <div className="max-w-[820px]">
        {faq.map((f, i) => (
          <details key={f.pergunta} open={i === 0} className="group border-b border-sd-linha first:border-t">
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
