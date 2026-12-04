# Sobral Digital · LAB (variante experimental)

Teste de motion e storytelling, criado em 2026-12-03 a partir de `../sobral-digital-landing` (a versão aprovada, que não muda por causa disto). Ia ao ar pela branch `landing-motion` (2026-12-04).

Rodar: `npm run dev -- --port 5181` (ou a configuração `lab` em `.claude/launch.json`).

## A história
1. **Abertura** (`Abertura.jsx`): a página começa no escuro ("Apagada, ninguém vê."). Rolando, a tela do celular acende com o L8 e a luz se espalha em pixels a partir dele (canvas, borda em Verde Aceso). O título "Tire seu negócio do escuro." sobe das máscaras e o celular vai para o lado. O interruptor leva a rolagem até o ponto aceso, devagar (4 s), para dar tempo de ver a luz se espalhar.
2. **Decisões** (`Decisoes.jsx`): o mesmo celular da abertura chega dando uma volta e "rola" um projeto de estudo real (Café & Prosa) em três telas; o cursor "Sobral Digital" aponta cada decisão; na quarta, abre a conversa com a mensagem real do `config.js`. O texto e a legenda entram quando o celular termina de chegar.
3. **Portfólio**: o celular dá outra volta e encaixa no card do Café & Prosa. As palavras do subtítulo mostram o print ao passar o mouse e acendem os cards daquele nicho (o clique deixa acesos).

Um celular só (`CelularViajante.jsx`): fixo na tela, segue as vagas vazias de cada cena (`lib/viagem.js`) e viaja de uma à outra; de costas, a tela troca sem aparecer.
4. **Processo em disco** (`ProcessoDisco.jsx`): 01–04 giram num arco; a etapa ativa para no ponteiro.
5. Dúvidas, diagnóstico e rodapé iguais aos da versão aprovada.

Movimento reduzido: tudo parado (hero aceso, decisões em cards, processo em grade) e sem Lenis.

## Regras quebradas com OK do fundador (2026-12-03)
Skills fora do `SKILLS.md`; rolagem que controla cenas; página que começa escura; L8 disparado pela rolagem; bibliotecas novas (`motion` no lugar de `framer-motion`, `lenis`).

## Skills e ferramentas usadas (para repetir em outros projetos)
- `motion-animate` (Motion para React: `useScroll`, `useTransform`, `MotionConfig reducedMotion`): todas as cenas.
- MCP do Motion (`search-motion-docs`): consulta da API antes de escrever.
- `framer-motion`: princípios de animação (antecipação, arco, tempo).
- `design-taste-frontend`: crítica de layout e composição.
- `review-animations` (padrões do Emil Kowalski): revisão final; curvas `cubic-bezier(.77,0,.175,1)` para mover e `cubic-bezier(.23,1,.32,1)` para entrar.
- Lenis (rolagem suave) e Playwright (prints das referências e testes).

## Referências
sbwebdesign.ch (decisões), andrew.cards (celular que conduz), miscstudio.nl (escuro → claro em pixels, disco do processo), nitehawk.co e designup.io (capítulos contínuos), Codrops Inline Hover Reveals e Text Character Animations.

## Arquivos
- `public/telas/caepro-fita.jpg`: três telas do site Café & Prosa no celular (início, cardápio, pedido), capturadas em 2026-12-03. A faixa de um depoimento no topo da terceira tela foi coberta e o telefone ficou fora do corte.

## Pendências
- JS: 116 KB gzip (a aprovada tem 53). Dá para reduzir com `LazyMotion`.
- `prefers-reduced-motion` testado; leitor de tela e Safari no iPhone, não.
