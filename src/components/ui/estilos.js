// Classes dos botões e textos repetidos (marca/design-system/components/Botao e Secao*).
export const btnPrincipal =
  'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-sd-sm bg-sd-esmeralda px-5 font-body text-sm font-bold leading-none text-white transition-[box-shadow,transform] duration-sd-fast ease-sd hover:-translate-y-px hover:shadow-sd-glow active:translate-y-px active:scale-[.985] active:duration-[90ms] motion-reduce:hover:translate-y-0 [&_svg]:transition-transform [&_svg]:duration-sd-fast [&_svg]:ease-sd hover:[&_svg]:translate-x-[3px]';

export const btnSecundario =
  'inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-sd-sm px-5 font-body text-sm font-bold leading-none text-sd-tinta shadow-[inset_0_0_0_1.5px_var(--sd-linha)] transition-[box-shadow,transform,background-color] duration-sd-fast ease-sd hover:shadow-[inset_0_0_0_1.5px_var(--sd-tinta)] active:scale-[.985] active:bg-sd-pedra active:duration-[90ms]';

export const btnLink =
  'inline-flex min-h-11 items-center px-0.5 font-body text-sm font-bold text-sd-esmeralda underline decoration-[1.5px] underline-offset-[5px] transition-[text-decoration-thickness,color] duration-sd-fast hover:decoration-[3px] active:scale-[.985] active:text-sd-tinta';

// Sublinhado que cresce da esquerda (links de navegação). Vai num <span> dentro do link.
export const sublinhado =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-[position:100%_100%] bg-no-repeat pb-1 transition-[background-size] duration-sd-fast ease-sd group-hover:bg-[length:100%_1.5px] group-hover:bg-[position:0_100%] motion-reduce:transition-none';

export const rotulo = 'font-body text-xs font-bold uppercase leading-none tracking-[.14em] text-sd-cinza';
export const textoApoio = 'max-w-[65ch] font-body text-[17px] leading-[1.6] text-sd-cinza';
export const secao = 'mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24';
export const cabecalhoSecao = 'mb-8 grid max-w-[760px] gap-4 lg:mb-12';
