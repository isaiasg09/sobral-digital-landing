import { useState } from 'react';
import { useIdioma } from '../../i18n/IdiomaContext';
import { btnPrincipal, btnSecundario } from '../ui/estilos';

const CHAVE = 'sd_consent';

export function lerConsentimento() {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

export function AvisoCookies({ onEscolha }) {
  const { t } = useIdioma();
  const [decidido, setDecidido] = useState(() => lerConsentimento() !== null);

  if (decidido) return null;

  function responder(valor) {
    try {
      localStorage.setItem(CHAVE, valor);
    } catch {
      // Navegação privada sem storage: segue apenas na sessão atual.
    }
    setDecidido(true);
    // gtag vem do snippet do GTM no index.html (Consent Mode: começa negado).
    window.gtag?.('consent', 'update', {
      analytics_storage: valor === 'accepted' ? 'granted' : 'denied',
    });
    onEscolha(valor === 'accepted');
  }

  return (
    <aside
      role="region"
      aria-label={t.cookies.aria}
      className="fixed bottom-4 left-4 right-4 z-50 max-w-md rounded-sd-md border border-sd-linha bg-white p-4 shadow-sd sm:right-auto sm:p-5"
    >
      <p className="font-body text-sm leading-relaxed text-sd-cinza">
        {t.cookies.textoAntes}
        <a href={t.cookies.hrefLink} className="font-semibold text-sd-esmeralda underline underline-offset-4">
          {t.cookies.textoLink}
        </a>
        {t.cookies.textoDepois}
      </p>
      <div className="mt-3.5 flex flex-wrap gap-2.5">
        <button type="button" onClick={() => responder('accepted')} className={`${btnPrincipal} min-h-10 px-4 text-xs`}>
          {t.cookies.aceitar}
        </button>
        <button type="button" onClick={() => responder('declined')} className={`${btnSecundario} min-h-10 px-4 text-xs`}>
          {t.cookies.recusar}
        </button>
      </div>
    </aside>
  );
}
