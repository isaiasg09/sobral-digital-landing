import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { redimensionarRolagem } from '../lib/rolagem';
import { DICIONARIO } from './dicionario';

const IdiomaContext = createContext(null);

function detectarIdioma(pathname) {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'pt';
}

function gravarCookieIdioma(idioma) {
  const seguro = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `sd_locale=${idioma}; path=/; max-age=31536000; SameSite=Lax${seguro}`;
}

function atualizarMeta(seletor, atributo, valor) {
  const el = document.querySelector(seletor);
  if (el) el.setAttribute(atributo, valor);
}

function sincronizarHead(t) {
  document.documentElement.lang = t.htmlLang;
  document.title = t.seo.title;
  atualizarMeta('meta[name="description"]', 'content', t.seo.description);
  atualizarMeta('link[rel="canonical"]', 'href', t.canonical);
  atualizarMeta('meta[property="og:locale"]', 'content', t.seo.ogLocale);
  atualizarMeta('meta[property="og:url"]', 'content', t.canonical);
  atualizarMeta('meta[property="og:title"]', 'content', t.seo.ogTitle);
  atualizarMeta('meta[property="og:description"]', 'content', t.seo.ogDescription);
  atualizarMeta('meta[property="og:image:alt"]', 'content', t.seo.ogImageAlt);
  atualizarMeta('meta[name="twitter:title"]', 'content', t.seo.ogTitle);
  atualizarMeta('meta[name="twitter:description"]', 'content', t.seo.ogDescription);
}

export function IdiomaProvider({ children }) {
  const [idioma, setIdioma] = useState(() => detectarIdioma(window.location.pathname));

  const trocarIdioma = useCallback((novoIdioma) => {
    if (novoIdioma !== 'pt' && novoIdioma !== 'en') return;

    gravarCookieIdioma(novoIdioma);

    const destino = novoIdioma === 'en' ? '/en' : '/';
    if (window.location.pathname !== destino) {
      const novaUrl = `${destino}${window.location.search}${window.location.hash}`;
      window.history.pushState({ idioma: novoIdioma }, '', novaUrl);
    }

    setIdioma(novoIdioma);
  }, []);

  useEffect(() => {
    const aoNavegar = () => setIdioma(detectarIdioma(window.location.pathname));
    window.addEventListener('popstate', aoNavegar);
    return () => window.removeEventListener('popstate', aoNavegar);
  }, []);

  useEffect(() => {
    sincronizarHead(DICIONARIO[idioma]);
    const id = window.requestAnimationFrame(() => redimensionarRolagem());
    return () => window.cancelAnimationFrame(id);
  }, [idioma]);

  const valor = useMemo(
    () => ({ idioma, t: DICIONARIO[idioma], trocarIdioma }),
    [idioma, trocarIdioma]
  );

  return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>;
}

export function useIdioma() {
  const ctx = useContext(IdiomaContext);
  if (!ctx) {
    throw new Error('useIdioma deve ser usado dentro de IdiomaProvider');
  }
  return ctx;
}
