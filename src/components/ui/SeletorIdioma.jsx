import { useIdioma } from '../../i18n/IdiomaContext';

export function SeletorIdioma({ noite = false, onTrocar, className = '' }) {
  const { idioma, t, trocarIdioma } = useIdioma();

  const selecionar = (novoIdioma) => {
    trocarIdioma(novoIdioma);
    onTrocar?.();
  };

  const estiloBotao = (ativo) => {
    const base =
      'inline-flex min-h-11 min-w-8 items-center justify-center rounded-sd-sm px-1.5 font-body text-xs font-bold uppercase tracking-[.08em] transition-colors duration-sd-fast ease-sd focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sd-foco';
    if (noite) {
      return `${base} ${ativo ? 'text-sd-aceso' : 'text-sd-apoio-noite hover:text-sd-claro'}`;
    }
    return `${base} ${ativo ? 'text-sd-esmeralda' : 'text-sd-cinza hover:text-sd-tinta'}`;
  };

  return (
    <div
      role="group"
      aria-label={t.idioma.seletorAria}
      className={`inline-flex items-center gap-0.5 ${className}`}
    >
      <button
        type="button"
        onClick={() => selecionar('pt')}
        aria-pressed={idioma === 'pt'}
        aria-label={t.idioma.mudarParaPt}
        className={estiloBotao(idioma === 'pt')}
      >
        PT
      </button>
      <span
        aria-hidden="true"
        className={`select-none text-xs ${noite ? 'text-sd-trilho' : 'text-sd-linha'}`}
      >
        |
      </span>
      <button
        type="button"
        onClick={() => selecionar('en')}
        aria-pressed={idioma === 'en'}
        aria-label={t.idioma.mudarParaEn}
        className={estiloBotao(idioma === 'en')}
      >
        EN
      </button>
    </div>
  );
}
