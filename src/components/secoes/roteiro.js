// Roteiro compartilhado entre as seções e o celular que viaja entre elas.

// Abertura: ponto da rolagem (0 a 1) em que a tela do celular acende.
export const ACENDE = 0.16;

// Decisões: como um site é feito, em quatro decisões, no celular de um projeto de estudo real (Café & Prosa).
export const decisoes = [
  { titulo: 'A primeira tela diz quem você é.', texto: 'Nome, o que você faz e onde fica, antes de qualquer rolagem.', marca: 'Título grande' },
  { titulo: 'O cardápio se lê com o polegar.', texto: 'Letra grande, foto de verdade e nada de PDF para baixar.', marca: 'Foto real' },
  { titulo: 'O pedido vai direto para o WhatsApp.', texto: 'Sem aplicativo no meio: um toque e a conversa abre com a sua equipe.', marca: 'Um toque' },
  { titulo: 'Agora é a vez do seu negócio.', texto: 'Peça o diagnóstico gratuito. O investimento é definido depois dele.', marca: 'Enviar' },
];

// Cada decisão ocupa 1/4 da rolagem; as trocas acontecem perto das fronteiras, com pausas no meio.
// A fita (public/telas/caepro-fita.jpg) são três telas do site: início, cardápio e pedido pelo WhatsApp.
export const PASSOS = [0, 0.19, 0.31, 0.44, 0.56, 0.69, 0.81, 1];
export const fitaY = ['0%', '0%', '-33.333%', '-33.333%', '-66.667%', '-66.667%', '-66.667%', '-66.667%'];
export const cursorX = ['50%', '50%', '58%', '58%', '50%', '50%', '86%', '86%'];
export const cursorY = ['36%', '36%', '58%', '58%', '82%', '82%', '91%', '91%'];
