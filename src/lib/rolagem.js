import Lenis from 'lenis';

let lenis = null;

// Rolagem com inércia. Com movimento reduzido fica a rolagem nativa do navegador.
export function iniciarRolagem() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({ autoRaf: true, anchors: true });
}

// opcoes: as do Lenis (duration, easing). Padrão: 1,6 s.
export function rolarAte(y, opcoes = {}) {
  if (lenis) lenis.scrollTo(y, { duration: 1.6, ...opcoes });
  else window.scrollTo(0, y);
}

export function redimensionarRolagem() {
  lenis?.resize();
}
