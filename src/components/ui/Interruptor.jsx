import { useIdioma } from '../../i18n/IdiomaContext';

export function Interruptor({ ligado, onChange, rotulos, className = 'text-sd-tinta' }) {
  const { t } = useIdioma();
  const rotulosAtivos = rotulos ?? t.interruptor.rotulos;

  return (
    <label className={`group relative inline-flex min-h-11 cursor-pointer select-none items-center gap-3 font-body text-sm font-bold ${className}`}>
      <input type="checkbox" role="switch" checked={ligado} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-8 w-[58px] flex-none rounded-full bg-sd-trilho transition-colors duration-sd-base ease-sd
          after:absolute after:left-1 after:top-1 after:size-6 after:rounded-full after:bg-sd-apoio-noite after:origin-left after:transition-[transform,background-color,box-shadow] after:duration-sd-base after:ease-sd
          group-hover:after:shadow-[0_0_0_5px_rgba(148,163,184,.28)] group-active:after:scale-x-[1.17]
          peer-checked:bg-sd-trilho-aceso peer-checked:after:translate-x-[26px] peer-checked:after:bg-sd-aceso peer-checked:after:origin-right peer-checked:after:shadow-[0_0_16px_var(--sd-aceso)]
          peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-sd-foco
          motion-reduce:after:transition-none"
      />
      <span>{ligado ? rotulosAtivos[1] : rotulosAtivos[0]}</span>
    </label>
  );
}
