import { useState } from 'react';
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
  const [decidido, setDecidido] = useState(() => lerConsentimento() !== null);

  if (decidido) return null;

  function responder(valor) {
    try {
      localStorage.setItem(CHAVE, valor);
    } catch {
      // Navegação privada sem storage: segue apenas na sessão atual.
    }
    setDecidido(true);
    onEscolha(valor === 'accepted');
  }

  return (
    <aside
      role="region"
      aria-label="Preferências de privacidade"
      className="fixed bottom-4 left-4 right-4 z-50 max-w-md rounded-sd-md border border-sd-linha bg-white p-4 shadow-sd sm:right-auto sm:p-5"
    >
      <p className="font-body text-sm leading-relaxed text-sd-cinza">
        Usamos métricas anônimas de acesso para melhorar o site, sem cookies de rastreamento. Veja a{' '}
        <a href="/privacidade.html" className="font-semibold text-sd-esmeralda underline underline-offset-4">
          Política de Privacidade
        </a>
        .
      </p>
      <div className="mt-3.5 flex flex-wrap gap-2.5">
        <button type="button" onClick={() => responder('accepted')} className={`${btnPrincipal} min-h-10 px-4 text-xs`}>
          Aceitar
        </button>
        <button type="button" onClick={() => responder('declined')} className={`${btnSecundario} min-h-10 px-4 text-xs`}>
          Recusar
        </button>
      </div>
    </aside>
  );
}
