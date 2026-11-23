import { PROJECT_METRICS, SOCIAL_LINKS } from '../config';

function resolveMetric(id, name, defaultBadge) {
  if (PROJECT_METRICS && typeof PROJECT_METRICS === 'object') {
    const candidate = PROJECT_METRICS[id] || PROJECT_METRICS[name] || null;
    if (
      typeof candidate === 'string' &&
      candidate.trim().length > 0 &&
      !candidate.includes('[')
    ) {
      return candidate.trim();
    }
  }
  return defaultBadge || null;
}

export const ptContent = {
  brand: {
    name: 'Sobral Digital',
    tagline: 'Sites para negócios locais',
    fullTitle: 'Sobral Digital | Sites que levam clientes ao WhatsApp'
  },
  nav: {
    skipToContent: 'Pular para o conteúdo principal',
    views: [
      { id: 'home', label: 'Início' },
      { id: 'portfolio', label: 'Portfólio' },
      { id: 'process', label: 'Processo' }
    ],
    ctaLabel: 'Diagnóstico grátis'
  },
  hero: {
    eyebrow: 'Sites para negócios locais',
    h1Part1: 'Quem procura seu serviço no Google',
    h1Shimmer: 'chega direto no seu WhatsApp',
    subtitle:
      'Criamos o site da sua cafeteria, barbearia, restaurante ou clínica. Abre rápido no celular, mostra o que você faz de melhor e leva o cliente para o seu WhatsApp. No ar em 48 horas.',
    primaryCta: 'Ver projetos no ar',
    secondaryCta: 'Pedir diagnóstico grátis',
    floatingBadges: [
      {
        id: 'badge-whatsapp',
        label: '+140% em agendamentos no WhatsApp',
        sub: 'Conversa direta, sem intermediários',
        accent: 'emerald'
      },
      {
        id: 'badge-google',
        label: '1º lugar no Google local',
        sub: 'Nas buscas da sua região',
        accent: 'indigo'
      },
      {
        id: 'badge-speed',
        label: 'Abre em menos de 1 segundo',
        sub: 'Ninguém desiste esperando carregar',
        accent: 'emerald'
      }
    ],
    studioMetrics: [
      {
        value: '3 s',
        label: 'Para o visitante confiar no seu negócio'
      },
      {
        value: '48 h',
        label: 'Da aprovação do protótipo ao site no ar'
      },
      {
        value: '24/7',
        label: 'Mostrando seu espaço e seus preços, mesmo de portas fechadas'
      },
      {
        value: '100%',
        label: 'Dos contatos chegam direto no seu WhatsApp'
      }
    ]
  },
  problemAuthority: {
    h2: 'O que o cliente encontra quando pesquisa por você',
    subtitle:
      'Quando um cliente pesquisa pelo seu serviço na cidade, ele compara você com o concorrente em segundos. Veja a diferença entre depender só de rede social e ter um site próprio.',
    withoutHeader: {
      badge: 'Hoje',
      title: 'Só com Instagram e Google Maps',
      caption: 'Perfil bagunçado e cliques perdidos no Maps'
    },
    withHeader: {
      badge: 'Com a Sobral Digital',
      title: 'Um site próprio, no ar 24 horas',
      caption: 'Mostra seu valor e leva o cliente ao WhatsApp'
    },
    pairs: [
      {
        id: 'first-impression',
        dimension: 'Primeira impressão no Google Maps',
        withoutTitle: 'Cliques perdidos para o concorrente ao lado',
        withoutDesc:
          'O cliente encontra apenas um número solto ou um link confuso, fica em dúvida se o local é realmente bom e volta para escolher outro na lista.',
        withTitle: 'Impacto visual que encerra a comparação',
        withDesc:
          'Ao tocar no seu link, o cliente entra em um ambiente digno de grande marca que transmite segurança e faz qualquer concorrente parecer amador.'
      },
      {
        id: 'contact-friction',
        dimension: 'Caminho até o fechamento',
        withoutTitle: 'Cliente perdido em links e perguntas repetitivas',
        withoutDesc:
          'O interessado precisa caçar destaques antigos, mandar "oi, qual o valor?" e esperar horas sem saber quais serviços você realmente oferece.',
        withTitle: 'Direcionamento para WhatsApp com intenção clara',
        withDesc:
          'O visitante já viu seus melhores serviços, entendeu seu diferencial e clica para abrir o WhatsApp com a mensagem certa para agendar.'
      },
      {
        id: 'brand-trust',
        dimension: 'Percepção de valor e preço',
        withoutTitle: 'Guerra de descontos por parecer igual a todos',
        withoutDesc:
          'Sem uma vitrine que mostre o verdadeiro nível do seu trabalho, o cliente acha tudo parecido e decide unicamente pelo mais barato.',
        withTitle: 'Autoridade imediata que valoriza o seu ticket',
        withDesc:
          'Apresentação impecável das suas especialidades, ambiente e depoimentos faz o cliente perceber que o seu serviço vale cada centavo.'
      },
      {
        id: 'availability',
        dimension: 'Vendas fora do horário comercial',
        withoutTitle: 'Atendimento travado quando você fecha as portas',
        withoutDesc:
          'À noite ou no fim de semana, quando o cliente finalmente tem tempo de procurar, ele não encontra informações claras e esfria a compra.',
        withTitle: 'Seu melhor vendedor trabalhando dia e noite',
        withDesc:
          'Sua página responde às dúvidas principais, apresenta o cardápio ou catálogo completo e deixa o pedido engatilhado no seu WhatsApp.'
      }
    ]
  },
  anatomy: {
    eyebrow: 'Como funciona',
    h2: 'Do Google ao WhatsApp em quatro passos',
    subtitle:
      'Você não precisa entender nada de programação. Cada site segue quatro etapas que levam quem pesquisa na sua cidade até o seu balcão.',
    steps: [
      {
        id: 'step-capture',
        stepNumber: '01',
        timeTag: 'Segundo 0 a 1',
        title: 'Aparecer nas buscas do Google',
        shortLabel: 'Busca no Google',
        headline: 'Quando procuram pelo seu serviço no bairro ou na cidade, sua empresa aparece com postura de líder.',
        description:
          'Estruturamos todos os títulos, endereços e palavras-chave do seu negócio para que o Google entenda exatamente o que você vende e destaque sua marca para quem já está com o cartão na mão.',
        bulletPoints: [
          'Presença profissional conectada ao seu perfil do Google Maps',
          'Abertura imediata no celular mesmo no 4G da rua',
          'Resumo claro de especialidades e localização logo no topo'
        ],
        visualStats: {
          metric: '1º clique',
          detail: 'Visitante encontra sua empresa com clareza total'
        }
      },
      {
        id: 'step-desire',
        stepNumber: '02',
        timeTag: 'Primeiros 3 segundos',
        title: 'Causar boa impressão em 3 segundos',
        shortLabel: 'Primeira impressão',
        headline: 'Nos primeiros 3 segundos, o cliente decide se a sua empresa é de confiança ou mais uma opção comum.',
        description:
          'Usamos contraste escuro de cinema, tipografia imponente e vitrines visuais dos seus melhores produtos ou procedimentos. O cliente sente na hora que está diante do melhor estabelecimento da região.',
        bulletPoints: [
          'Destaque visual para os seus serviços ou pratos de maior margem',
          'Acabamento de marca grande que elimina pedidos de desconto',
          'Leitura rápida e agradável pensada para quem está no celular'
        ],
        visualStats: {
          metric: '3 segundos',
          detail: 'Tempo para encantar o olhar e prender a atenção'
        }
      },
      {
        id: 'step-trust',
        stepNumber: '03',
        timeTag: 'Segundos 4 a 15',
        title: 'Responder as dúvidas antes da conversa',
        shortLabel: 'Dúvidas respondidas',
        headline: 'Eliminamos todas as dúvidas que impediriam o cliente de entrar em contato com você.',
        description:
          'Antes mesmo de falar com sua equipe, o visitante vê seus diferenciais, conhece seu espaço, entende como funciona o atendimento e sente total segurança para dar o próximo passo.',
        bulletPoints: [
          'Apresentação transparente de benefícios e diferenciais da casa',
          'Destaques de qualidade, higiene, tradição ou tecnologia',
          'Respostas diretas para as dúvidas mais comuns do seu público'
        ],
        visualStats: {
          metric: 'Zero dúvida',
          detail: 'Objeções resolvidas antes mesmo da conversa começar'
        }
      },
      {
        id: 'step-whatsapp',
        stepNumber: '04',
        timeTag: 'Momento da decisão',
        title: 'Um toque até o seu WhatsApp',
        shortLabel: 'WhatsApp',
        headline: 'Sem cadastros longos ou carrinhos confusos: um toque leva o cliente decidido direto ao seu WhatsApp.',
        description:
          'Possuímos botões inteligentes acompanhando toda a leitura. Quando o desejo atinge o pico, o cliente clica e já abre o seu WhatsApp com uma mensagem clara dizendo exatamente o que deseja agendar ou pedir.',
        bulletPoints: [
          'Mensagem personalizada pronta para agilizar sua recepção',
          'Botão flutuante sempre ao alcance do polegar no smartphone',
          'Mais tempo para você atender bem quem realmente quer comprar'
        ],
        visualStats: {
          metric: 'Venda direta',
          detail: 'Lead qualificado chamando no seu WhatsApp comercial'
        }
      }
    ]
  },
  portfolio: {
    eyebrow: 'Projetos no ar',
    h2: 'Sites que já atendem clientes de verdade',
    subtitle:
      'Cada projeto foi feito para um negócio de verdade. Veja a estratégia de cada um e abra o site real em uma nova guia.',
    liveBadge: 'No ar',
    openCaseStudyLabel: 'Abrir site',
    openExternalLabel: 'Abrir site',
    viewAllPortfolioCta: 'Ver todos os projetos',
    caseStudyModal: {
      backLabel: 'Voltar',
      desktopView: 'Computador',
      mobileView: 'Celular',
      challengeHeading: 'O desafio',
      solutionHeading: 'O que fizemos',
      resultsHeading: 'Resultado',
      ctaButton: 'Quero um site assim'
    },
    items: [
      {
        id: 'cafe-e-prosa',
        name: 'Café & Prosa',
        aliases: 'Cafeteria & Cozinha de Tradição',
        niche: 'Cafeteria & Cozinha de Tradição',
        url: 'https://caepro.vercel.app/',
        metric: resolveMetric(
          'cafe-e-prosa',
          'Café & Prosa',
          'Cardápio e reservas pelo WhatsApp'
        ),
        accentColor: 'emerald',
        headline: 'Transformando tradição gastronômica em desejo imediato na tela do celular.',
        summary:
          'Uma experiência acolhedora e sofisticada que apresenta o cardápio artesanal, conta a história da casa e convida famílias e clientes locais a visitarem o espaço.',
        challenge:
          'Muitos clientes pesquisavam cafeterias na região pelo celular, mas não conseguiam sentir o aconchego do ambiente nem visualizar as opções de cafés especiais e pratos da casa antes de sair de casa, acabando em redes de fast-food comuns.',
        solution:
          'Desenvolvemos uma vitrine digital envolvente que destaca os grãos selecionados, a confeitaria artesanal e o ambiente familiar logo na primeira dobra, com acesso rápido ao cardápio, localização exata e contato direto via WhatsApp para reservas e encomendas.',
        highlights: [
          'Cardápio visual organizado por momentos do dia',
          'Rota direta integrada para atrair visitantes próximos',
          'Atmosfera aconchegante que aumenta o ticket médio por mesa'
        ]
      },
      {
        id: 'gauchos-hair',
        name: "Gauchos's Hair",
        aliases: 'Barbearia Premium / Estilo Trust Barbershop',
        niche: 'Barbearia Premium',
        url: 'https://gauhair.vercel.app/',
        metric: resolveMetric(
          'gauchos-hair',
          "Gauchos's Hair",
          'Agendamento direto no WhatsApp'
        ),
        accentColor: 'indigo',
        headline: 'Posicionamento masculino de alto padrão que lota a agenda sem depender de descontos.',
        summary:
          'Identidade imponente para barbearia clássica e moderna, desenhada para valorizar combos de barba e cabelo e levar o cliente direto ao agendamento no WhatsApp.',
        challenge:
          'No mercado de barbearias, quem não transmite exclusividade acaba refém de clientes que só perguntam preço. Além disso, o atendimento perdia muito tempo respondendo dúvidas básicas sobre valores de corte, barba e horários disponíveis.',
        solution:
          'Construímos uma Flagship Digital com estética de clube exclusivo, apresentando cada serviço e ritual de barbearia com clareza, destacando a maestria dos profissionais e integrando botões de agendamento rápido que já iniciam a conversa no WhatsApp.',
        highlights: [
          'Apresentação clara de cortes, barba terapia e pacotes VIP',
          'Redução drástica de mensagens curiosas sem intenção de agendar',
          'Imagem de marca forte que fideliza o público masculino exigente'
        ]
      },
      {
        id: 'estacao-da-comida',
        name: 'Estação da Comida Sorocaba',
        aliases: 'Gastronomia Regional / Estilo Artisan Food',
        niche: 'Gastronomia',
        url: 'https://etcs-dun.vercel.app/',
        metric: resolveMetric(
          'estacao-da-comida',
          'Estação da Comida Sorocaba',
          'Pedidos sem taxa de aplicativo'
        ),
        accentColor: 'emerald',
        headline: 'Despertando apetite nos primeiros segundos e levando pedidos direto para o balcão.',
        summary:
          'Plataforma gastronômica vibrante criada para destacar o sabor caseiro, facilitar a escolha dos pratos do dia e converter fome em pedidos rápidos pelo WhatsApp.',
        challenge:
          'Restaurantes locais sofrem com taxas abusivas de aplicativos de entrega ou cardápios em PDF que demoram para baixar e são impossíveis de ler no celular na hora do almoço.',
        solution:
          'Criamos uma página ultrarrápida com foco visual nos pratos principais, informações claras de horário de funcionamento, endereço em Sorocaba e atalhos diretos para o cliente fazer seu pedido ou tirar dúvidas no WhatsApp em poucos toques.',
        highlights: [
          'Leitura instantânea no celular na hora de pico do almoço',
          'Vendas diretas no WhatsApp sem pagar comissões para terceiros',
          'Destaque para pratos executivos e especialidades da casa'
        ]
      },
      {
        id: 'dluxo-hair',
        name: "D'luxo Hair",
        aliases: 'Estética & Beleza Avançada / Estilo Clínica Prime',
        niche: 'Estética',
        url: 'https://dlux-liart.vercel.app/',
        metric: resolveMetric(
          'dluxo-hair',
          "D'luxo Hair",
          'Avaliações agendadas pelo WhatsApp'
        ),
        accentColor: 'indigo',
        headline: 'Elegância e confiança clínica para atrair clientes de procedimentos de alto valor.',
        summary:
          'Design sofisticado para estética e beleza, projetado para transmitir segurança técnica, valorizar resultados e conduzir clientes a uma avaliação personalizada no WhatsApp.',
        challenge:
          'Procedimentos estéticos e capilares de maior valor exigem extrema confiança. Quando a cliente encontra apenas fotos soltas nas redes sociais, ela sente insegurança sobre a estrutura do espaço e adia o agendamento.',
        solution:
          'Entregamos um ambiente digital luxuoso que apresenta os tratamentos com delicadeza e autoridade, explica os cuidados de cada protocolo e convida a visitante para uma consultoria individual via WhatsApp com a equipe especialista.',
        highlights: [
          'Visual de clínica e salão boutique que atrai público qualificado',
          'Jornada consultiva que prepara a cliente para tratamentos completos',
          'Atendimento humanizado iniciado com um clique no celular'
        ]
      }
    ]
  },
  process: {
    eyebrow: 'Processo',
    h2: 'Do diagnóstico ao site no ar em três passos',
    subtitle:
      'Sabemos que você não tem tempo a perder com reuniões intermináveis. Cuidamos do texto, do visual e da parte técnica.',
    steps: [
      {
        number: '01',
        title: 'Diagnóstico e protótipo sem compromisso',
        description:
          'Analisamos como sua empresa aparece hoje na sua cidade, identificamos onde você está perdendo clientes e desenhamos a proposta visual ideal para o seu negócio.'
      },
      {
        number: '02',
        title: 'Ajustes com a sua equipe',
        description:
          'Escrevemos os textos persuasivos focados em vendas, organizamos seus melhores serviços e ajustamos cada botão de WhatsApp para funcionar exatamente como sua equipe atende.'
      },
      {
        number: '03',
        title: 'Site no ar em 48 horas',
        description:
          'Colocamos sua nova estrutura no ar em tempo recorde, pronta para receber clientes do Google Maps, do Instagram e de campanhas de anúncios com velocidade máxima.'
      }
    ],
    finalCta: {
      title: 'Vamos ver como sua empresa aparece hoje no Google',
      subtitle:
        'Chame no WhatsApp e receba um diagnóstico gratuito da presença digital do seu negócio.',
      buttonText: 'Pedir diagnóstico grátis'
    }
  },
  faq: {
    eyebrow: 'Dúvidas',
    h2: 'Perguntas frequentes',
    subtitle:
      'Tire suas dúvidas sobre prazos, funcionamento no celular e como cuidamos de tudo para você focar apenas em atender seus clientes.',
    items: [
      {
        question: 'Eu preciso entender de tecnologia ou programação para ter esse site?',
        answer:
          'Absolutamente nada. Nós entregamos tudo 100% pronto, configurado e funcionando. Você não precisa mexer em código nem em ferramentas complicadas — sua única função será responder os novos clientes que chegarem no seu WhatsApp.'
      },
      {
        question: 'Em quanto tempo meu novo site fica pronto e publicado no ar?',
        answer:
          'Nosso processo é focado em agilidade comercial. Após alinharmos os detalhes do seu negócio no diagnóstico e aprovarmos o refinamento, realizamos a publicação oficial em até 48 horas.'
      },
      {
        question: 'Como o site funciona para quem acessa pelo celular?',
        answer:
          'Mais de 85% das buscas locais acontecem pelo smartphone. Por isso, desenhamos cada tela pensando primeiro na experiência do polegar no celular: letras nítidas, carregamento instantâneo no 4G/5G e botão de WhatsApp sempre visível.'
      },
      {
        question: 'E se eu precisar atualizar um telefone, endereço ou serviço depois?',
        answer:
          'Você conta com suporte direto da nossa equipe pelo WhatsApp. Sempre que precisar ajustar uma informação comercial, horário de atendimento ou destaque de serviço, basta nos mandar uma mensagem que resolvemos rapidamente.'
      },
      {
        question: 'Eu já tenho Instagram. Por que preciso de um site próprio?',
        answer:
          'No Instagram o cliente se distrai com vídeos, notificações e concorrentes a cada segundo, além de não aparecer no topo para quem pesquisa um serviço urgente no Google. Sua página própria é o seu território exclusivo: sem distrações, feita com um único objetivo — fazer o visitante chamar você no WhatsApp.'
      }
    ]
  },
  floatingWhatsApp: {
    label: 'Diagnóstico grátis',
    ariaLabel: 'Conversar no WhatsApp e solicitar diagnóstico gratuito'
  },
  footer: {
    h2: 'Contato e navegação',
    portfolioTitle: 'Projetos no ar',
    navigationTitle: 'Navegação',
    contactTitle: 'Atendimento',
    contactDescription:
      'Sites para negócios locais que levam clientes direto ao WhatsApp.',
    contactButton: 'Falar no WhatsApp',
    rightsReserved: 'Todos os direitos reservados.'
  }
};

export function getActiveSocialLinks() {
  if (!SOCIAL_LINKS || typeof SOCIAL_LINKS !== 'object') {
    return [];
  }
  return Object.entries(SOCIAL_LINKS)
    .filter(
      ([, url]) =>
        typeof url === 'string' &&
        url.trim().length > 0 &&
        !url.includes('[')
    )
    .map(([platform, url]) => ({
      platform,
      url: url.trim()
    }));
}

export function useContent() {
  return ptContent;
}
