# Sobral Digital

Site da Sobral Digital, que faz sites e landing pages para negócios locais: [sobraldigital.com.br](https://sobraldigital.com.br).

## Tecnologias

React 18, Vite, Tailwind CSS, Motion (animações) e Lenis (rolagem suave). Hospedado na Vercel.

## Rodar localmente

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

`npm run build` gera a versão final em `dist/`, e `npm run preview` serve essa versão no computador, para conferir.

## Estrutura

| Caminho | O que tem |
| --- | --- |
| `index.html`, `en/index.html` | Entradas da home em português (`/`) e em inglês (`/en`) |
| `src/components/` | Seções, layout e componentes da home |
| `src/i18n/dicionario.js` | Textos da home nos dois idiomas |
| `src/config.js` | Links de WhatsApp e Instagram |
| `src/styles/tokens.css` | Cores e medidas da marca |
| `public/` | Páginas em HTML puro, imagens, fontes (`fontes.css` e `fontes/`), `robots.txt` e `sitemap.xml` |
| `middleware.js` | Escolhe o idioma da home: segue a escolha da pessoa e, sem ela, leva quem está fora do Brasil para `/en` |
| `vercel.json` | Endereços das páginas e cabeçalhos de segurança |

## Criar uma página

1. Crie o arquivo `public/nome-da-pagina.html`.
2. Adicione o endereço em `vercel.json` e, para funcionar no ambiente local, em `vite.config.js`.
3. Inclua a página em `public/sitemap.xml`.

O título e a descrição da home ficam no HTML e em `src/i18n/dicionario.js`. Ao mudar um, mude o outro.

## Acessibilidade

Para quem prefere menos movimento no sistema, a home aparece sem as animações de rolagem.
