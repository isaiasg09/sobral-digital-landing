
---

### Arquivo 2: `docs/i18n/02-dicionario-e-localizacao.md`

```markdown
# 02 — Dicionário Completo e Diretrizes de Localização (`pt` vs. `en`)

## 1. Diretrizes de Localização
- **Canais de contato idênticos**:
  - `WHATSAPP_NUMBER = "551151969134"`
  - `INSTAGRAM_URL = "https://www.instagram.com/sobraldigital.com.br/"`
- **WhatsApp dinâmico**: `src/config.js` exporta `WHATSAPP_MESSAGES = { pt: "...", en: "..." }` (mantendo `WHATSAPP_MESSAGE` apontando para `pt` por retrocompatibilidade) e `buildWhatsAppUrl(customMessage, idioma = 'pt')` seleciona a mensagem correta por idioma.
- **Projetos de estudo reais**: manter os nomes próprios originais dos projetos de portfólio e as cidades reais exibidas nos prints (ex.: `Coffee Shop · Itu, Brazil`), traduzindo apenas o nicho, país, rótulos e textos alternativos (`alt`/`aria-label`).
- **Moeda e contexto comercial (`/en`)**: nenhuma menção a `R$` ou `iFood` em `/en`; usar USD (`$39/month`) e referências globais (`delivery apps`, `third-party apps`).

---

## 2. Dicionário Completo (`src/i18n/dicionario.js`)

### 2.1 Configuração & Metadados SEO
| Chave | `pt` | `en` |
| :--- | :--- | :--- |
| `htmlLang` | `pt-BR` | `en` |
| `canonical` | `https://sobraldigital.com.br/` | `https://sobraldigital.com.br/en` |
| `whatsappMessage` | `Olá! Quero o diagnóstico gratuito.` | `Hi! I'd like a free website audit.` |
| `seo.title` | `Sobral Digital · Acenda sua vitrine` | `Sobral Digital · Light up your storefront` |
| `seo.description` | `Sites e landing pages para negócios locais: site próprio, rápido no celular e com caminho direto para o WhatsApp da sua equipe. Diagnóstico gratuito; investimento definido depois do diagnóstico.` | `Custom websites and landing pages for local businesses: fast on mobile, built to convert, and connected straight to your team's WhatsApp. Free audit; clear pricing afterward.` |
| `seo.ogLocale` | `pt_BR` | `en_US` |
| `seo.ogTitle` | `Sobral Digital · Tire seu negócio do escuro.` | `Sobral Digital · Bring your business out of the dark.` |
| `seo.ogDescription` | `Site próprio, rápido no celular e com caminho direto para o WhatsApp. Peça um diagnóstico gratuito.` | `A fast, mobile-first website of your own with a direct path to WhatsApp. Request a free audit.` |
| `seo.ogImageAlt` | `Exemplo de site criado pela Sobral Digital exibido no computador` | `Example of a custom business website built by Sobral Digital displayed on desktop` |
| `seo.jsonLdDescription` | `Sites e landing pages para negócios locais: site próprio, rápido no celular e com caminho direto para o WhatsApp da sua equipe.` | `Custom websites and landing pages for local businesses: fast on mobile and connected directly to your team's WhatsApp.` |

---

### 2.2 Layout, Navegação, Acessibilidade e Cookies
| Chave / Componente | `pt` | `en` |
| :--- | :--- | :--- |
| `app.pularConteudo` (`App.jsx`) | `Pular para o conteúdo` | `Skip to content` |
| `cabecalho.logoAria` | `Sobral Digital, início` | `Sobral Digital, home` |
| `cabecalho.navAria` | `Principal` | `Main navigation` |
| `cabecalho.navMobileAria` | `Principal (celular)` | `Main navigation (mobile)` |
| `cabecalho.links` | `Projetos` / `Como funciona` / `Dúvidas` | `Projects` / `How it works` / `FAQ` |
| `cabecalho.ctaDesktop` | `Pedir diagnóstico` | `Get free audit` |
| `cabecalho.ctaMobile` | `Pedir diagnóstico gratuito` | `Request free audit` |
| `cabecalho.abrirMenu` / `fecharMenu` | `Abrir menu` / `Fechar menu` | `Open menu` / `Close menu` |
| `idioma.seletorAria` | `Selecionar idioma` | `Select language` |
| `idioma.mudarParaPt` | `Português` | `Switch language to Portuguese` |
| `idioma.mudarParaEn` | `Mudar idioma para inglês` | `English` |
| `whatsappFixo.rotulo` | `WhatsApp` | `WhatsApp` |
| `rodape.tagline` | `Acenda sua vitrine.` | `Light up your storefront.` |
| `rodape.colNavegue` | `Navegue` | `Navigate` |
| `rodape.colContato` | `Fale com a gente` | `Get in touch` |
| `rodape.copyright` | `© 2026 Sobral Digital · Sites e landing pages para negócios locais.` | `© 2026 Sobral Digital · Websites & landing pages for local businesses.` |
| `rodape.privacidade` (`href`) | `Privacidade` (`/privacidade.html`) | `Privacy` (`/en/privacy.html`) |
| `rodape.termos` (`href`) | `Termos` (`/termos-de-servico.html`) | `Terms` (`/en/terms.html`) |
| `cookies.aria` | `Preferências de privacidade` | `Privacy preferences` |
| `cookies.textoAntes` | `Usamos métricas anônimas de acesso para melhorar o site, sem cookies de rastreamento. Veja a ` | `We use anonymous traffic metrics to improve the site, with no tracking cookies. Read our ` |
| `cookies.textoLink` (`href`) | `Política de Privacidade` (`/privacidade.html`) | `Privacy Policy` (`/en/privacy.html`) |
| `cookies.textoDepois` | `.` | `.` |
| `cookies.aceitar` / `recusar` | `Aceitar` / `Recusar` | `Accept` / `Decline` |

---

### 2.3 Seção 1: Abertura (`Abertura.jsx` & `Interruptor.jsx`)
| Chave | `pt` | `en` |
| :--- | :--- | :--- |
| `abertura.eyebrowEscuro` | `Role para acender` | `Scroll to light it up` |
| `abertura.tituloEscuro` | `Apagada, ninguém vê.` | `Invisible in the dark.` |
| `abertura.palavras` | `[['Tire', 0.6], ['seu', 0.612], ['negócio', 0.63], ['do', 0.662], ['escuro.', 0.676]]` | `[['Bring', 0.6], ['your', 0.612], ['business', 0.63], ['out of', 0.652], ['the', 0.666], ['dark.', 0.678]]` |
| `abertura.h1ParadoAntes` | `Tire seu negócio do ` | `Bring your business out of the ` |
| `abertura.h1ParadoDestaque` | `escuro` | `dark` |
| `abertura.h1ParadoDepois` | `.` | `.` |
| `abertura.textoHero` | `Site próprio, claro e rápido no celular, com caminho direto para o WhatsApp da sua equipe. Investimento definido após diagnóstico.` | `A fast, mobile-first website of your own—connected straight to your team's WhatsApp. Clear pricing after your free audit.` |
| `abertura.ctaPrincipal` | `Pedir diagnóstico gratuito` | `Request free audit` |
| `abertura.ctaSecundario` | `Ver projetos` | `View projects` |
| `abertura.celularAria` | `Página inicial do site Café & Prosa, projeto de estudo, no celular` | `Café & Prosa concept website homepage on mobile` |
| `interruptor.rotulos` | `['Vitrine apagada', 'Vitrine acesa']` | `['Lights off', 'Lights on']` |

---

### 2.4 Seção 2: Decisões (`Decisoes.jsx`, `roteiro.js`, `CelularViajante.jsx` & `Mockup.jsx`)
| Chave | `pt` | `en` |
| :--- | :--- | :--- |
| `decisoes.tituloSrOnly` | `Como um site é feito, em quatro decisões` | `How we build your site, in four decisions` |
| `decisoes.tituloParado` | `Como um site é feito, em quatro decisões.` | `How we build your site, in four decisions.` |
| `decisoes.prefixoContador` | `Decisão` | `Decision` |
| `decisoes.celularAria` | `Telas do site Café & Prosa no celular: início, cardápio e pedido pelo WhatsApp` | `Café & Prosa mobile screens: homepage, menu, and WhatsApp inquiry` |
| `decisoes.cta` | `Pedir diagnóstico gratuito` | `Request free audit` |
| `mockup.selo` | `Projeto de estudo` | `Concept project` |

**Array `decisoes.itens` (4 itens):**
1. **01**
   - `pt`: título `A primeira tela diz quem você é.` · texto `Nome, o que você faz e onde fica, antes de qualquer rolagem.` · marca `Título grande`
   - `en`: título `The first screen says who you are.` · texto `Your name, what you offer, and where you are—before any scrolling.` · marca `Bold headline`
2. **02**
   - `pt`: título `O cardápio se lê com o polegar.` · texto `Letra grande, foto de verdade e nada de PDF para baixar.` · marca `Foto real`
   - `en`: título `Your menu, built for the thumb.` · texto `Crisp type, real photos, and no PDFs to download.` · marca `Real photos`
3. **03**
   - `pt`: título `O pedido vai direto para o WhatsApp.` · texto `Sem aplicativo no meio: um toque e a conversa abre com a sua equipe.` · marca `Um toque`
   - `en`: título `Inquiries go straight to WhatsApp.` · texto `No middleman apps: one tap opens a direct chat with your team.` · marca `One tap`
4. **04**
   - `pt`: título `Agora é a vez do seu negócio.` · texto `Peça o diagnóstico gratuito. O investimento é definido depois dele.` · marca `Enviar`
   - `en`: título `Now it's your turn.` · texto `Request your free website audit. Pricing comes after we review your presence.` · marca `Send`

---

### 2.5 Seção 3: Portfólio (`Portfolio.jsx`)
| Chave | `pt` | `en` |
| :--- | :--- | :--- |
| `portfolio.rotulo` | `Projetos` | `Projects` |
| `portfolio.h2Antes` | `Veja como fica na ` | `See how it looks on ` |
| `portfolio.h2Destaque` | `tela` | `screen` |
| `portfolio.h2Depois` | `.` | `.` |
| `portfolio.subtitulo` *(segmentado para `<Revela>`)* | prefixo: `Projetos de estudo para ` · cafe: `cafeterias` · sep1: `, ` · padaria: `padaria` · sep2: ` e ` · clinica: `clínica` · sufixo: `, do jeito que o cliente vê no computador e no celular.` | prefixo: `Concept projects for ` · cafe: `coffee shops` · sep1: `, ` · padaria: `a bakery` · sep2: `, and ` · clinica: `a clinic` · sufixo: `—shown just as your customers see them on desktop and mobile.` |
| `portfolio.verProjeto` | `Ver projeto` | `View project` |
| `portfolio.novaAbaSrOnly` | ` (abre o site em nova aba)` | ` (opens website in a new tab)` |
| `portfolio.altDesktop(nome)` | `Página inicial do site ${nome} no computador` | `${nome} website homepage on desktop` |
| `portfolio.altMobile(nome)` | `Página inicial do site ${nome} no celular` | `${nome} website homepage on mobile` |

**Contextos por `id` de projeto (mantendo `nome` original):**
- `caepro` (`Café & Prosa`): `Cafeteria · Itu (SP)` / `Coffee Shop · Itu, Brazil`
- `cafeteriadocarmo` (`Cafeteria do Carmo`): `Cafeteria · Betim (MG)` / `Coffee Shop · Betim, Brazil`
- `hauer` (`Clínica Veterinária Hauer`): `Clínica veterinária · Curitiba (PR)` / `Veterinary Clinic · Curitiba, Brazil`
- `freva` (`Freva Café`): `Cafeteria · Recife (PE)` / `Coffee Shop · Recife, Brazil`
- `docetempero` (`Doce Tempero`): `Café e padaria · Chapecó (SC)` / `Café & Bakery · Chapecó, Brazil`
- `mbcoffee` (`MB Coffee Design`): `Cafeteria · Sobral (CE)` / `Coffee Shop · Sobral, Brazil`

---

### 2.6 Seção 4: Processo (`ProcessoDisco.jsx`, `Processo.jsx` & `etapas.js`)
| Chave | `pt` | `en` |
| :--- | :--- | :--- |
| `processo.rotulo` | `Como funciona` | `How it works` |
| `processo.h2Antes` | `Do diagnóstico ao ar, em ` | `From audit to launch, in ` |
| `processo.h2Destaque` | `4 etapas` | `4 steps` |
| `processo.h2Depois` | `.` | `.` |
| `processo.etapaContador(n, total)` | `Etapa ${n} de ${total}` | `Step ${n} of ${total}` |

**Array `processo.etapas` (com `id` estável para `key` no disco):**
1. `id: 'diagnostico'`
   - `pt`: `Diagnóstico gratuito` — `Olhamos como seu negócio aparece hoje no Google, no Instagram e no WhatsApp.`
   - `en`: `Free audit` — `We review how your business shows up today on Google, Instagram, and WhatsApp.`
2. `id: 'proposta'`
   - `pt`: `Proposta sob medida` — `Você recebe o que faríamos e o investimento, definido pelo diagnóstico.`
   - `en`: `Tailored proposal` — `You get a clear action plan and custom quote based on your audit.`
3. `id: 'criacao'`
   - `pt`: `Criação e ajustes` — `Montamos o site com seus textos, fotos e cardápio, e ajustamos com você.`
   - `en`: `Build & refinement` — `We build your site with your copy, photos, and offerings—refining every detail with you.`
4. `id: 'no-ar'`
   - `pt`: `No ar` — `Site publicado, rápido no celular e com o botão que abre o seu WhatsApp.`
   - `en`: `Live launch` — `Your site goes live—fast on mobile and wired straight to your WhatsApp.`

---

### 2.7 Seção 5: Dúvidas / FAQ (`Duvidas.jsx`)
| Chave | `pt` | `en` |
| :--- | :--- | :--- |
| `duvidas.rotulo` | `Dúvidas` | `FAQ` |
| `duvidas.h2Antes` | `Perguntas de quem tem ` | `Questions local ` |
| `duvidas.h2Destaque` | `loja` | `owners` |
| `duvidas.h2Depois` | `.` | ` ask.` |

**Itens `duvidas.itens` (`en` revisado; `pt` preservado integralmente do `Duvidas.jsx` atual):**
1. **Q:** `How much does a website cost?`
   **A:** `The setup cost is scoped during your free audit, based on what your business needs. Ongoing hosting and maintenance start at $39/month.`
2. **Q:** `How fast will my website be ready?`
   **A:** `Within 24 hours of your audit, once you share your basic business details.`
3. **Q:** `Does the free audit take long or carry any obligation?`
   **A:** `Quick and with zero obligation. We review how your business shows up on Google and mobile today, walk you through what we'd improve, and you only move forward if it makes sense.`
4. **Q:** `Does the WhatsApp button use an automated bot?`
   **A:** `Not by default—it opens a direct chat with your team so customers talk to a real person. If you need automated greetings or basic lead routing, we can include that in your proposal.`
5. **Q:** `I already have Instagram or delivery apps. Why do I need a website?`
   **A:** `Social media and third-party apps rely on algorithms or take commissions. Your own website is your permanent storefront on Google: it builds credibility, showcases what you offer without distractions, and sends customers straight to your WhatsApp.`
6. **Q:** `Does it work well on mobile devices?`
   **A:** `Yes. Every page is designed mobile-first—right where most of your customers search and browse.`
7. **Q:** `Do I need all my photos and copy ready beforehand?`
   **A:** `It helps, but you don't need everything ready on day one. During the audit, we align on what you already have and what we'll help you put together.`

---

### 2.8 Seção 6: CTA Final (`Diagnostico.jsx`)
| Chave | `pt` | `en` |
| :--- | :--- | :--- |
| `diagnostico.rotulo` | `Diagnóstico gratuito` | `Free website audit` |
| `diagnostico.h2Antes` | `Acenda sua ` | `Light up your ` |
| `diagnostico.h2Destaque` | `vitrine` | `storefront` |
| `diagnostico.h2Depois` | `.` | `.` |
| `diagnostico.texto` | `Conte como o seu negócio funciona hoje. A gente olha sua presença digital e responde com o que faria — o investimento vem depois, sob diagnóstico.` | `Tell us how your business runs today. We'll review your online presence and send back what we'd build—with clear pricing tailored to your audit.` |
| `diagnostico.ctaPrincipal` | `Pedir diagnóstico no WhatsApp` | `Request audit on WhatsApp` |
| `diagnostico.ctaSecundario` | `Ver projetos antes` | `See projects first` |