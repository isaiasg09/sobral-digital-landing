import { useIdioma } from '../../i18n/IdiomaContext';

export function Selo({ className = '' }) {
  const { t } = useIdioma();
  return (
    <span className={`inline-flex min-h-[26px] items-center gap-2 rounded-full bg-sd-pedra px-2.5 font-body text-[11px] font-bold uppercase tracking-[.1em] text-sd-tinta before:size-1.5 before:rounded-full before:bg-sd-esmeralda ${className}`}>
      {t.mockup.selo}
    </span>
  );
}

export function MockupNavegador({ src, alt, endereco, prioridade = false }) {
  return (
    <figure className="m-0 min-w-0 overflow-hidden rounded-sd-md bg-white shadow-[inset_0_0_0_1px_var(--sd-linha),var(--sd-shadow)]">
      <div className="flex h-10 items-center gap-3 border-b border-sd-linha px-3.5">
        <span aria-hidden="true" className="flex flex-none gap-1.5">
          {[0, 1, 2].map((i) => <i key={i} className="size-[9px] rounded-full bg-sd-linha" />)}
        </span>
        <span className="mx-auto h-6 min-w-0 max-w-[340px] flex-1 truncate rounded-full bg-sd-pedra px-3 text-center font-body text-xs font-medium leading-6 text-sd-cinza">
          {endereco}
        </span>
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-sd-pedra">
        <img
          src={src}
          alt={alt}
          width="1440"
          height="900"
          fetchpriority={prioridade ? 'high' : undefined}
          loading={prioridade ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover object-top"
        />
      </div>
    </figure>
  );
}

export function MockupCelular({ src, alt, className = '', noite = false }) {
  return (
    <figure className={`m-0 w-full rounded-[30px] p-2 ${noite ? 'bg-sd-noite-2 shadow-[inset_0_0_0_1px_var(--sd-trilho)]' : 'bg-sd-tinta shadow-sd'} ${className}`}>
      <div className={`relative aspect-[390/844] overflow-hidden rounded-sd-lg bg-sd-pedra before:absolute before:left-1/2 before:top-2 before:z-10 before:h-4 before:w-[34%] before:-translate-x-1/2 before:rounded-full ${noite ? 'before:bg-sd-noite-2' : 'before:bg-sd-tinta'}`}>
        <img src={src} alt={alt} width="390" height="844" loading="lazy" decoding="async" className="size-full object-cover object-top" />
      </div>
    </figure>
  );
}
