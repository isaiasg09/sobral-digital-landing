import { buildWhatsAppUrl, INSTAGRAM_URL } from '../../config';
import { sublinhado } from '../ui/estilos';

const linkRodape = 'group inline-flex min-h-11 items-center font-body text-sm font-medium transition-colors hover:text-sd-esmeralda';
const L = ({ children, ...p }) => <a {...p} className={linkRodape}><span className={sublinhado}>{children}</span></a>;
const tituloColuna = 'mb-2 font-body text-xs font-bold uppercase tracking-[.14em] text-sd-cinza';

export function Rodape() {
  return (
    <footer className="bg-sd-pedra text-sd-tinta">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-5 pb-6 pt-10 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-8 lg:px-10 lg:pt-12">
        <div className="col-span-2 lg:col-span-1">
          <img src="/marca/logo-horizontal.svg" alt="Sobral Digital" width="150" height="32" loading="lazy" className="h-auto w-[150px]" />
          <p className="mt-3.5 font-display text-xl font-bold tracking-[-.03em]">Acenda sua vitrine.</p>
        </div>
        <div>
          <h2 className={tituloColuna}>Navegue</h2>
          <ul className="grid">
            <li><L href="#projetos">Projetos</L></li>
            <li><L href="#processo">Como funciona</L></li>
            <li><L href="#duvidas">Dúvidas</L></li>
          </ul>
        </div>
        <div>
          <h2 className={tituloColuna}>Fale com a gente</h2>
          <ul className="grid">
            <li><L href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</L></li>
            <li><L href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @sobraldigital.com.br</L></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 border-t border-sd-linha px-5 pb-6 pt-5 font-body text-sm font-medium text-sd-cinza sm:flex-row sm:px-8 lg:px-10">
        <span>© 2026 Sobral Digital · Sites e landing pages para negócios locais.</span>
        <span className="flex gap-4">
          <a href="/privacidade.html" className="inline-flex min-h-11 items-center hover:text-sd-esmeralda hover:underline">Privacidade</a>
          <a href="/termos-de-servico.html" className="inline-flex min-h-11 items-center hover:text-sd-esmeralda hover:underline">Termos</a>
        </span>
      </div>
    </footer>
  );
}
