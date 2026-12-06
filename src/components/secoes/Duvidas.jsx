import { cabecalhoSecao, rotulo, secao } from '../ui/estilos';

const faq = [
  { pergunta: 'Quanto custa um site?', resposta: 'O investimento inicial é definido no diagnóstico gratuito, conforme o que o seu negócio precisa. Para manter o site no ar com manutenção, a mensalidade geralmente é de R$ 150/mês.' },
  { pergunta: 'Em quanto tempo o site fica pronto?', resposta: 'Em até 24 horas depois do diagnóstico e do envio das informações básicas do seu negócio.' },
  { pergunta: 'O diagnóstico gratuito demora ou tem compromisso?', resposta: 'É feito na hora e sem compromisso. A gente analisa como a sua loja aparece hoje no Google e no celular, mostra o que faria e você só avança se fizer sentido.' },
  { pergunta: 'O botão de WhatsApp responde sozinho?', resposta: 'Por padrão, não: ele abre uma conversa direta com a sua equipe para o cliente falar com uma pessoa de verdade. Se o seu negócio precisar de triagem ou resposta automática inicial, a gente avalia e inclui essa implementação na proposta do diagnóstico.' },
  { pergunta: 'Já tenho Instagram ou iFood. Por que preciso de um site?', resposta: 'O Instagram e os aplicativos dependem de algoritmo ou cobram comissão. O site é a sua vitrine própria no Google: passa mais autoridade, mostra seus produtos ou serviços sem distração e leva o cliente direto para o seu WhatsApp.' },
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
