# 01 — Arquitetura de Internacionalização (i18n), Roteamento Edge e SEO

## 1. Objetivo e Escopo
Publicar a versão internacional em inglês (`/en`) da landing page da **Sobral Digital** (`sobraldigital.com.br`) preservando integralmente:
- **Raiz (`/`)**: versão padrão em Português (`pt-BR`), mantendo SEO, URLs e comportamento atuais no Brasil.
- **Rota (`/en`)**: versão internacional em Inglês (`en`), com HTML estático próprio para SEO/Open Graph, copy localizada para EUA/Europa, preços de manutenção em USD (`$39/month`) e mensagem pré-preenchida de WhatsApp em inglês.
- **Canais inalterados**: WhatsApp `551151969134` e Instagram `https://www.instagram.com/sobraldigital.com.br/`.
- **Geo-redirecionamento automático na Edge**: visitantes acessando `/` de fora do Brasil (`x-vercel-ip-country !== 'BR'`) são redirecionados com HTTP `307` para `/en`, respeitando crawlers e preferência manual via cookie `sd_locale`.

---

## 2. Decisão Arquitetural: Vite Multi-Page (2 HTMLs) + Bundle React Compartilhado

Para evitar que previews sociais (WhatsApp, LinkedIn, X/Twitter) e crawlers sem JS recebam metadados em português na rota `/en`, o build Vite opera em modo **Multi-Page App (MPA)** com dois entrypoints HTML que apontam para o **mesmo** `/src/main.jsx`:

- `index.html` (`pt-BR`): `<html lang="pt-BR">`, canonical `https://sobraldigital.com.br/`, `og:locale="pt_BR"`, JSON-LD e metadados em português + tags `hreflang`.
- `en/index.html` (`en`): `<html lang="en">`, canonical `https://sobraldigital.com.br/en`, `og:locale="en_US"`, JSON-LD e metadados em inglês + tags `hreflang` recíprocas.

### Configuração em `vite.config.js`
- Adicionar `build.rollupOptions.input` com `main: resolve(__dirname, 'index.html')` e `en: resolve(__dirname, 'en/index.html')`.
- Manter os `manualChunks` existentes (`react`, `motion`, `lenis`). O bundle JS/CSS continua único e compartilhado entre `/` e `/en`.
- Em `tailwind.config.js`, incluir `'./en/index.html'` no array `content`.
- **Importante no `index.html` e `en/index.html`**: não adicionar nenhum `<script>` inline (o `Content-Security-Policy` do `vercel.json` bloqueia inline scripts). O `<script type="application/ld+json">` é permitido por ser dado estruturado não executável.

### Páginas Estáticas Auxiliares (`public/`)
- Criar `public/en/privacy.html` e `public/en/terms.html` (mesmo estilo minimalista de `public/privacidade.html` e `public/termos-de-servico.html`, `lang="en"`, links de retorno para `/en`, WhatsApp `551151969134` em inglês e menção ao cookie estritamente funcional `sd_locale`).
- Atualizar `public/404.html` para incluir link discreto para `/en` sem adicionar scripts inline.
- Atualizar `public/sitemap.xml` adicionando `xmlns:xhtml="http://www.w3.org/1999/xhtml"` no `<urlset>`, listando `/`, `/en` (com `<xhtml:link rel="alternate" hreflang="pt-BR" | "en" | "x-default" />`) e as páginas legais PT e EN.

---

## 3. Fluxo de Geo-Redirecionamento na Edge (Vercel)

### 3.1 `middleware.js` na raiz do projeto
Usar `@vercel/functions` (`next`) para passthrough seguro em projetos Vite/não-Next.js na Vercel.

- **Matcher restrito**: `export const config = { matcher: '/' };` (roda somente na raiz `/`, nunca em `/en`, `/assets/*`, `/telas/*`, `/marca/*` ou páginas legais).
- **Ordem exata de avaliação**:
  1. **Método HTTP**: se `request.method !== 'GET' && request.method !== 'HEAD'`, retornar `next()`.
  2. **Crawlers / Bots**: testar `request.headers.get('user-agent') || ''` contra:
     `/googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|facebot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|applebot|oai-searchbot|gptbot|claudebot|perplexitybot/i`
     Se der match -> `return next()`.
  3. **Cookie de preferência manual (`sd_locale`)**: extrair via regex `/(?:^|;\s*)sd_locale=(pt|en)(?:;|$)/` no header `cookie`:
     - Se `pt` -> `return next()`.
     - Se `en` -> redirecionar `307` para `/en` preservando `url.search`.
  4. **Geolocalização (`x-vercel-ip-country`)**:
     - Ler `const country = request.headers.get('x-vercel-ip-country')?.toUpperCase();`.
     - Se `country && country !== 'BR'` -> redirecionar `307` para `/en` preservando `url.search`.
     - Caso contrário (`BR` ou ausente em ambiente local) -> `return next()`.
- **Headers na resposta `307`**:
  Construir com `new Response(null, { status: 307, headers: { Location: destino.toString(), 'Cache-Control': 'private, no-store', Vary: 'x-vercel-ip-country, Cookie, User-Agent' } })`.

### 3.2 `vercel.json`
Preservar todos os `headers` existentes (incluindo CSP e cache imutável de `/telas/*` e `/marca/*`) e adicionar:
```json
"trailingSlash": false,
"rewrites": [
  { "source": "/en", "destination": "/en/index.html" },
  { "source": "/en/", "destination": "/en/index.html" }
]