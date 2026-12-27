import { buildWhatsAppUrl, INSTAGRAM_URL } from '../../config';
import { useIdioma } from '../../i18n/IdiomaContext';
import { SeletorIdioma } from '../ui/SeletorIdioma';
import { sublinhado } from '../ui/estilos';

const linkRodape = 'group inline-flex min-h-11 items-center font-body text-sm font-medium transition-colors hover:text-sd-esmeralda';
const L = ({ children, ...p }) => <a {...p} className={linkRodape}><span className={sublinhado}>{children}</span></a>;
const tituloColuna = 'mb-2 font-body text-xs font-bold uppercase tracking-[.14em] text-sd-cinza';

export function Rodape() {
  const { idioma, t } = useIdioma();

  return (
    <footer className="bg-sd-pedra text-sd-tinta">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-5 pb-6 pt-10 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-8 lg:px-10 lg:pt-12">
        <div className="col-span-2 lg:col-span-1">
          <img src="/marca/logo-horizontal.svg" alt="Sobral Digital" width="150" height="32" loading="lazy" className="h-auto w-[150px]" />
          <p className="mt-3.5 font-display text-xl font-bold tracking-[-.03em]">{t.rodape.tagline}</p>
        </div>
        <div>
          <h2 className={tituloColuna}>{t.rodape.colNavegue}</h2>
          <ul className="grid">
            {t.cabecalho.links.map((l) => (
              <li key={l.href}><L href={l.href}>{l.rotulo}</L></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={tituloColuna}>{t.rodape.colContato}</h2>
          <ul className="grid">
            <li><L href={buildWhatsAppUrl(undefined, idioma)} target="_blank" rel="noopener noreferrer">{t.whatsappFixo.rotulo}</L></li>
            <li><L href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @sobraldigital.com.br</L></li>
          </ul>
        </div>
      </div>
      {t.rodape.paginas && (
        <nav aria-label={t.rodape.paginasAria} className="mx-auto max-w-[1200px] px-5 pb-3 sm:px-8 lg:px-10">
          <ul className="flex flex-wrap gap-x-5 font-body text-sm font-medium text-sd-cinza">
            {t.rodape.paginas.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="inline-flex min-h-11 items-center hover:text-sd-esmeralda hover:underline">
                  {p.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 border-t border-sd-linha px-5 pb-6 pt-5 font-body text-sm font-medium text-sd-cinza sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <span>{t.rodape.copyright}</span>
        <span className="flex flex-wrap items-center gap-4">
          <SeletorIdioma />
          <a href={t.rodape.privacidade.href} className="inline-flex min-h-11 items-center hover:text-sd-esmeralda hover:underline">
            {t.rodape.privacidade.rotulo}
          </a>
          <a href={t.rodape.termos.href} className="inline-flex min-h-11 items-center hover:text-sd-esmeralda hover:underline">
            {t.rodape.termos.rotulo}
          </a>
        </span>
      </div>
    </footer>
  );
}
