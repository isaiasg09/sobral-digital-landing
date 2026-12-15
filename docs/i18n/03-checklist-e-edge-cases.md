# 03 — Mapa de Alterações, Edge Cases e Checklist de Validação

## 1. Mapa de Arquivos (Criar / Editar)

```text
sobral-digital-landing/
├── middleware.js                     # [NOVO] Vercel Routing Middleware (@vercel/functions -> next())
├── en/
│   └── index.html                    # [NOVO] Entrypoint HTML estático EN (SEO, OG, hreflang, JSON-LD)
├── vercel.json                       # [EDITAR] trailingSlash: false + rewrites /en -> /en/index.html
├── vite.config.js                    # [EDITAR] rollupOptions.input (index.html + en/index.html)
├── tailwind.config.js                # [EDITAR] Incluir './en/index.html' em content
├── index.html                        # [EDITAR] Adicionar tags <link rel="alternate" hreflang="...">
├── package.json                      # [EDITAR] Adicionar dependência @vercel/functions
├── public/
│   ├── sitemap.xml                   # [EDITAR] xmlns:xhtml + /en + hreflang + páginas legais EN
│   ├── 404.html                      # [EDITAR] Adicionar link discreto para /en (sem script inline)
│   └── en/
│       ├── privacy.html              # [NOVO] Política de Privacidade em inglês (menciona sd_locale funcional)
│       └── terms.html                # [NOVO] Termos de Serviço em inglês
└── src/
    ├── i18n/
    │   ├── dicionario.js             # [NOVO] Dicionário completo PT/EN (02-dicionario-e-localizacao.md)
    │   └── IdiomaContext.jsx         # [NOVO] Provider, useIdioma(), cookie sd_locale, pushState, sync <head>
    ├── config.js                     # [EDITAR] WHATSAPP_MESSAGES { pt, en } + buildWhatsAppUrl(msg, idioma)
    ├── lib/
    │   └── rolagem.js                # [EDITAR] Exportar redimensionarRolagem() (lenis?.resize())
    ├── App.jsx                       # [EDITAR] Envolver com IdiomaProvider + skip link localizado
    └── components/
        ├── layout/
        │   ├── Cabecalho.jsx         # [EDITAR] useIdioma() + Seletor PT | EN (desktop respeita prop noite + mobile)
        │   ├── Rodape.jsx            # [EDITAR] useIdioma() + Seletor PT | EN + links /en/privacy.html e /en/terms.html
        │   ├── WhatsAppFixo.jsx      # [EDITAR] buildWhatsAppUrl(undefined, idioma)
        │   └── AvisoCookies.jsx      # [EDITAR] useIdioma() com link inline segmentado + aria-label localizado
        ├── secoes/
        │   ├── Abertura.jsx          # [EDITAR] PALAVRAS, textos, aria-label, key={`${idioma}-${i}`}
        │   ├── CelularViajante.jsx   # [EDITAR] progressoTexto [0,1], sync Conversa ao trocar idioma, recalcular posição em useEffect([idioma])
        │   ├── Decisoes.jsx          # [EDITAR] useIdioma(), key={`${idioma}-${atual}`}, aria-label do celular, atual === decisoes.length - 1
        │   ├── Portfolio.jsx         # [EDITAR] Subtítulo segmentado mantendo <Revela>, contextos, alt e sr-only localizados
        │   ├── ProcessoDisco.jsx     # [EDITAR] useIdioma(), key={et.id} estável no disco, contador localizado
        │   ├── Processo.jsx          # [EDITAR] useIdioma(), key={e.id}
        │   ├── Duvidas.jsx           # [EDITAR] useIdioma(), H2 localizado, key={`${idioma}-${i}`}
        │   └── Diagnostico.jsx       # [EDITAR] useIdioma() + buildWhatsAppUrl(undefined, idioma)
        └── ui/
            ├── Interruptor.jsx       # [EDITAR] Rótulos padrão via useIdioma()
            └── Mockup.jsx            # [EDITAR] Selo via useIdioma()