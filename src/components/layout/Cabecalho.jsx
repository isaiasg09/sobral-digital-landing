import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useIdioma } from '../../i18n/IdiomaContext';
import { SeletorIdioma } from '../ui/SeletorIdioma';
import { btnPrincipal, sublinhado } from '../ui/estilos';

// noite: sobre a Abertura escura (LAB). Sem ela (movimento reduzido), volta ao cabeçalho claro.
export function Cabecalho({ noite = false }) {
  const { t } = useIdioma();
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return undefined;
    const fechar = (e) => e.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', fechar);
    return () => window.removeEventListener('keydown', fechar);
  }, [aberto]);

  return (
    <header className={noite ? 'absolute inset-x-0 top-0 z-30' : 'relative z-30 bg-sd-marfim'}>
      <div className="mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <a href="#inicio" aria-label={t.cabecalho.logoAria} className="inline-flex min-h-11 items-center">
          <img
            src={noite ? '/marca/logo-horizontal-noturno.svg' : '/marca/logo-horizontal.svg'}
            alt=""
            width="150"
            height="32"
            className="h-auto w-[126px] md:w-[150px]"
          />
        </a>
        <nav aria-label={t.cabecalho.navAria} className="hidden items-center gap-6 md:flex">
          {t.cabecalho.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group inline-flex min-h-11 items-center font-body text-sm font-semibold transition-colors ${noite ? 'text-sd-claro hover:text-sd-aceso' : 'text-sd-tinta hover:text-sd-esmeralda'}`}
            >
              <span className={sublinhado}>{l.rotulo}</span>
            </a>
          ))}
          <SeletorIdioma noite={noite} />
          <a href="#diagnostico" className={btnPrincipal}>{t.cabecalho.ctaDesktop}</a>
        </nav>
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          aria-label={aberto ? t.cabecalho.fecharMenu : t.cabecalho.abrirMenu}
          onClick={() => setAberto(!aberto)}
          className={`grid size-11 place-items-center rounded-sd-sm md:hidden ${noite ? 'text-sd-claro shadow-[inset_0_0_0_1.5px_var(--sd-trilho)]' : 'text-sd-tinta shadow-[inset_0_0_0_1.5px_var(--sd-linha)]'}`}
        >
          {aberto ? <X className="size-[22px]" aria-hidden="true" /> : <Menu className="size-[22px]" aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="menu-celular"
        aria-label={t.cabecalho.navMobileAria}
        hidden={!aberto}
        className="absolute inset-x-0 top-full animate-sd-surgir border-t border-sd-linha bg-sd-marfim px-5 pb-6 pt-2 shadow-sd md:hidden"
      >
        {t.cabecalho.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setAberto(false)}
            className="flex min-h-[52px] items-center border-b border-sd-linha font-display text-xl font-bold tracking-[-.03em] text-sd-tinta"
          >
            {l.rotulo}
          </a>
        ))}
        <div className="flex min-h-[52px] items-center justify-between border-b border-sd-linha">
          <span className="font-body text-xs font-bold uppercase tracking-[.14em] text-sd-cinza">
            {t.idioma.seletorAria}
          </span>
          <SeletorIdioma onTrocar={() => setAberto(false)} />
        </div>
        <a href="#diagnostico" onClick={() => setAberto(false)} className={`mt-4 w-full ${btnPrincipal}`}>
          {t.cabecalho.ctaMobile}
        </a>
      </nav>
    </header>
  );
}
