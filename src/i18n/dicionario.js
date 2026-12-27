export const DICIONARIO = {
  pt: {
    htmlLang: 'pt-BR',
    canonical: 'https://sobraldigital.com.br/',
    whatsappMessage: 'Olá! Quero o diagnóstico gratuito.',
    seo: {
      title: 'Sobral Digital · Acenda sua vitrine',
      description:
        'Sites e landing pages para negócios locais: site próprio, rápido no celular e com caminho direto para o WhatsApp da sua equipe. Diagnóstico gratuito; investimento definido depois do diagnóstico.',
      ogLocale: 'pt_BR',
      ogTitle: 'Sobral Digital · Tire seu negócio do escuro.',
      ogDescription:
        'Site próprio, rápido no celular e com caminho direto para o WhatsApp. Peça um diagnóstico gratuito.',
      ogImageAlt: 'Exemplo de site criado pela Sobral Digital exibido no computador',
      jsonLdDescription:
        'Sites e landing pages para negócios locais: site próprio, rápido no celular e com caminho direto para o WhatsApp da sua equipe.',
    },
    app: {
      pularConteudo: 'Pular para o conteúdo',
    },
    cabecalho: {
      logoAria: 'Sobral Digital, início',
      navAria: 'Principal',
      navMobileAria: 'Principal (celular)',
      links: [
        { href: '#projetos', rotulo: 'Projetos' },
        { href: '#processo', rotulo: 'Como funciona' },
        { href: '#duvidas', rotulo: 'Dúvidas' },
      ],
      ctaDesktop: 'Pedir diagnóstico',
      ctaMobile: 'Pedir diagnóstico gratuito',
      abrirMenu: 'Abrir menu',
      fecharMenu: 'Fechar menu',
    },
    idioma: {
      seletorAria: 'Selecionar idioma',
      mudarParaPt: 'Português',
      mudarParaEn: 'Mudar idioma para inglês',
    },
    whatsappFixo: {
      rotulo: 'WhatsApp',
    },
    rodape: {
      tagline: 'Acenda sua vitrine.',
      colNavegue: 'Navegue',
      colContato: 'Fale com a gente',
      copyright: '© 2026 Sobral Digital · Sites e landing pages para negócios locais.',
      paginasAria: 'Sites e guias',
      paginas: [
        { rotulo: 'Site para barbearia', href: '/site-para-barbearia' },
        { rotulo: 'Site para dentista', href: '/site-para-dentista' },
        { rotulo: 'Site para médico', href: '/site-para-medico' },
        { rotulo: 'Quanto custa um site', href: '/quanto-custa-um-site' },
        { rotulo: 'Quanto custa uma landing page', href: '/quanto-custa-uma-landing-page' },
        { rotulo: 'Empresa no Google Maps', href: '/como-colocar-empresa-no-google-maps' },
      ],
      privacidade: { rotulo: 'Privacidade', href: '/privacidade.html' },
      termos: { rotulo: 'Termos', href: '/termos-de-servico.html' },
    },
    cookies: {
      aria: 'Preferências de privacidade',
      textoAntes:
        'Usamos o Google Analytics para entender como o site é usado. Os cookies de análise só são gravados se você aceitar. Veja a ',
      textoLink: 'Política de Privacidade',
      hrefLink: '/privacidade.html',
      textoDepois: '.',
      aceitar: 'Aceitar',
      recusar: 'Recusar',
    },
    abertura: {
      eyebrowEscuro: 'Role para acender',
      tituloEscuro: 'Apagada, ninguém vê.',
      palavras: [
        ['Tire', 0.6],
        ['seu', 0.612],
        ['negócio', 0.63],
        ['do', 0.662],
        ['escuro.', 0.676],
      ],
      h1ParadoAntes: 'Tire seu negócio do ',
      h1ParadoDestaque: 'escuro',
      h1ParadoDepois: '.',
      textoHero:
        'Site próprio, claro e rápido no celular, com caminho direto para o WhatsApp da sua equipe. Investimento definido após diagnóstico.',
      ctaPrincipal: 'Pedir diagnóstico gratuito',
      ctaSecundario: 'Ver projetos',
      celularAria: 'Página inicial do site Café & Prosa, projeto de estudo, no celular',
    },
    interruptor: {
      rotulos: ['Vitrine apagada', 'Vitrine acesa'],
    },
    decisoes: {
      tituloSrOnly: 'Como um site é feito, em quatro decisões',
      tituloParado: 'Como um site é feito, em quatro decisões.',
      prefixoContador: 'Decisão',
      celularAria:
        'Telas do site Café & Prosa no celular: início, cardápio e pedido pelo WhatsApp',
      cta: 'Pedir diagnóstico gratuito',
      itens: [
        {
          titulo: 'A primeira tela diz quem você é.',
          texto: 'Nome, o que você faz e onde fica, antes de qualquer rolagem.',
          marca: 'Título grande',
        },
        {
          titulo: 'O cardápio se lê com o polegar.',
          texto: 'Letra grande, foto de verdade e nada de PDF para baixar.',
          marca: 'Foto real',
        },
        {
          titulo: 'O pedido vai direto para o WhatsApp.',
          texto: 'Sem aplicativo no meio: um toque e a conversa abre com a sua equipe.',
          marca: 'Um toque',
        },
        {
          titulo: 'Agora é a vez do seu negócio.',
          texto: 'Peça o diagnóstico gratuito. O investimento é definido depois dele.',
          marca: 'Enviar',
        },
      ],
    },
    mockup: {
      selo: 'Projeto de estudo',
    },
    portfolio: {
      rotulo: 'Projetos',
      h2Antes: 'Veja como fica na ',
      h2Destaque: 'tela',
      h2Depois: '.',
      h3: 'Criação de sites para negócios locais',
      subtitulo: {
        prefixo: 'Projetos de estudo para ',
        cafe: 'cafeterias',
        sep1: ', ',
        padaria: 'padaria',
        sep2: ' e ',
        clinica: 'clínica',
        sufixo: ', do jeito que o cliente vê no computador e no celular.',
      },
      verProjeto: 'Ver projeto',
      novaAbaSrOnly: ' (abre o site em nova aba)',
      altDesktop: (nome) => `Página inicial do site ${nome} no computador`,
      altMobile: (nome) => `Página inicial do site ${nome} no celular`,
      contextos: {
        caepro: 'Cafeteria · Itu (SP)',
        cafeteriadocarmo: 'Cafeteria · Betim (MG)',
        hauer: 'Clínica veterinária · Curitiba (PR)',
        freva: 'Cafeteria · Recife (PE)',
        docetempero: 'Café e padaria · Chapecó (SC)',
        mbcoffee: 'Cafeteria · Sobral (CE)',
      },
    },
    processo: {
      rotulo: 'Como funciona',
      h2Antes: 'Do diagnóstico ao ar, em ',
      h2Destaque: '4 etapas',
      h2Depois: '.',
      etapaContador: (n, total) => `Etapa ${n} de ${total}`,
      etapas: [
        {
          id: 'diagnostico',
          titulo: 'Diagnóstico gratuito',
          texto:
            'Olhamos como seu negócio aparece hoje no Google, no Instagram e no WhatsApp.',
        },
        {
          id: 'proposta',
          titulo: 'Proposta sob medida',
          texto: 'Você recebe o que faríamos e o investimento, definido pelo diagnóstico.',
        },
        {
          id: 'criacao',
          titulo: 'Criação e ajustes',
          texto: 'Montamos o site com seus textos, fotos e cardápio, e ajustamos com você.',
        },
        {
          id: 'no-ar',
          titulo: 'No ar',
          texto: 'Site publicado, rápido no celular e com o botão que abre o seu WhatsApp.',
        },
      ],
    },
    duvidas: {
      rotulo: 'Dúvidas',
      h2Antes: 'Perguntas de quem tem ',
      h2Destaque: 'loja',
      h2Depois: '.',
      itens: [
        {
          pergunta: 'Quanto custa um site?',
          resposta:
            'O investimento inicial é definido no diagnóstico gratuito, conforme o que o seu negócio precisa. Para manter o site no ar com manutenção, a mensalidade geralmente é de R$ 150/mês.',
        },
        {
          pergunta: 'Em quanto tempo o site fica pronto?',
          resposta:
            'Em até 24 horas depois do diagnóstico e do envio das informações básicas do seu negócio.',
        },
        {
          pergunta: 'O diagnóstico gratuito demora ou tem compromisso?',
          resposta:
            'É feito na hora e sem compromisso. A gente analisa como a sua loja aparece hoje no Google e no celular, mostra o que faria e você só avança se fizer sentido.',
        },
        {
          pergunta: 'O botão de WhatsApp responde sozinho?',
          resposta:
            'Por padrão, não: ele abre uma conversa direta com a sua equipe para o cliente falar com uma pessoa de verdade. Se o seu negócio precisar de triagem ou resposta automática inicial, a gente avalia e inclui essa implementação na proposta do diagnóstico.',
        },
        {
          pergunta: 'Já tenho Instagram ou iFood. Por que preciso de um site?',
          resposta:
            'O Instagram e os aplicativos dependem de algoritmo ou cobram comissão. O site é a sua vitrine própria no Google: passa mais autoridade, mostra seus produtos ou serviços sem distração e leva o cliente direto para o seu WhatsApp.',
        },
        {
          pergunta: 'Funciona bem no celular?',
          resposta:
            'Sim. A página é pensada primeiro para a tela do celular, onde a maioria dos clientes procura.',
        },
        {
          pergunta: 'Preciso ter as fotos e os textos prontos?',
          resposta:
            'Ajuda, mas não precisa estar tudo pronto. No diagnóstico combinamos o que você já tem e o que falta.',
        },
      ],
    },
    diagnostico: {
      rotulo: 'Diagnóstico gratuito',
      h2Antes: 'Acenda sua ',
      h2Destaque: 'vitrine',
      h2Depois: '.',
      texto:
        'Conte como o seu negócio funciona hoje. A gente olha sua presença digital e responde com o que faria — o investimento vem depois, sob diagnóstico.',
      ctaPrincipal: 'Pedir diagnóstico no WhatsApp',
      ctaSecundario: 'Ver projetos antes',
    },
  },
  en: {
    htmlLang: 'en',
    canonical: 'https://sobraldigital.com.br/en',
    whatsappMessage: "Hi! I'd like a free website audit.",
    seo: {
      title: 'Sobral Digital · Light up your storefront',
      description:
        "Custom websites and landing pages for local businesses: fast on mobile, built to convert, and connected straight to your team's WhatsApp. Free audit; clear pricing afterward.",
      ogLocale: 'en_US',
      ogTitle: 'Sobral Digital · Bring your business out of the dark.',
      ogDescription:
        'A fast, mobile-first website of your own with a direct path to WhatsApp. Request a free audit.',
      ogImageAlt:
        'Example of a custom business website built by Sobral Digital displayed on desktop',
      jsonLdDescription:
        "Custom websites and landing pages for local businesses: fast on mobile and connected directly to your team's WhatsApp.",
    },
    app: {
      pularConteudo: 'Skip to content',
    },
    cabecalho: {
      logoAria: 'Sobral Digital, home',
      navAria: 'Main navigation',
      navMobileAria: 'Main navigation (mobile)',
      links: [
        { href: '#projetos', rotulo: 'Projects' },
        { href: '#processo', rotulo: 'How it works' },
        { href: '#duvidas', rotulo: 'FAQ' },
      ],
      ctaDesktop: 'Get free audit',
      ctaMobile: 'Request free audit',
      abrirMenu: 'Open menu',
      fecharMenu: 'Close menu',
    },
    idioma: {
      seletorAria: 'Select language',
      mudarParaPt: 'Switch language to Portuguese',
      mudarParaEn: 'English',
    },
    whatsappFixo: {
      rotulo: 'WhatsApp',
    },
    rodape: {
      tagline: 'Light up your storefront.',
      colNavegue: 'Navigate',
      colContato: 'Get in touch',
      copyright: '© 2026 Sobral Digital · Websites & landing pages for local businesses.',
      privacidade: { rotulo: 'Privacy', href: '/en/privacy.html' },
      termos: { rotulo: 'Terms', href: '/en/terms.html' },
    },
    cookies: {
      aria: 'Privacy preferences',
      textoAntes:
        'We use Google Analytics to understand how the site is used. Analytics cookies are only set if you accept. Read our ',
      textoLink: 'Privacy Policy',
      hrefLink: '/en/privacy.html',
      textoDepois: '.',
      aceitar: 'Accept',
      recusar: 'Decline',
    },
    abertura: {
      eyebrowEscuro: 'Scroll to light it up',
      tituloEscuro: 'Invisible in the dark.',
      palavras: [
        ['Bring', 0.6],
        ['your', 0.612],
        ['business', 0.63],
        ['out of', 0.652],
        ['the', 0.666],
        ['dark.', 0.678],
      ],
      h1ParadoAntes: 'Bring your business out of the ',
      h1ParadoDestaque: 'dark',
      h1ParadoDepois: '.',
      textoHero:
        "A fast, mobile-first website of your own—connected straight to your team's WhatsApp. Clear pricing after your free audit.",
      ctaPrincipal: 'Request free audit',
      ctaSecundario: 'View projects',
      celularAria: 'Café & Prosa concept website homepage on mobile',
    },
    interruptor: {
      rotulos: ['Lights off', 'Lights on'],
    },
    decisoes: {
      tituloSrOnly: 'How we build your site, in four decisions',
      tituloParado: 'How we build your site, in four decisions.',
      prefixoContador: 'Decision',
      celularAria: 'Café & Prosa mobile screens: homepage, menu, and WhatsApp inquiry',
      cta: 'Request free audit',
      itens: [
        {
          titulo: 'The first screen says who you are.',
          texto: 'Your name, what you offer, and where you are—before any scrolling.',
          marca: 'Bold headline',
        },
        {
          titulo: 'Your menu, built for the thumb.',
          texto: 'Crisp type, real photos, and no PDFs to download.',
          marca: 'Real photos',
        },
        {
          titulo: 'Inquiries go straight to WhatsApp.',
          texto: 'No middleman apps: one tap opens a direct chat with your team.',
          marca: 'One tap',
        },
        {
          titulo: "Now it's your turn.",
          texto:
            'Request your free website audit. Pricing comes after we review your presence.',
          marca: 'Send',
        },
      ],
    },
    mockup: {
      selo: 'Concept project',
    },
    portfolio: {
      rotulo: 'Projects',
      h2Antes: 'See how it looks on ',
      h2Destaque: 'screen',
      h2Depois: '.',
      subtitulo: {
        prefixo: 'Concept projects for ',
        cafe: 'coffee shops',
        sep1: ', ',
        padaria: 'a bakery',
        sep2: ', and ',
        clinica: 'a clinic',
        sufixo: '—shown just as your customers see them on desktop and mobile.',
      },
      verProjeto: 'View project',
      novaAbaSrOnly: ' (opens website in a new tab)',
      altDesktop: (nome) => `${nome} website homepage on desktop`,
      altMobile: (nome) => `${nome} website homepage on mobile`,
      contextos: {
        caepro: 'Coffee Shop · Itu, Brazil',
        cafeteriadocarmo: 'Coffee Shop · Betim, Brazil',
        hauer: 'Veterinary Clinic · Curitiba, Brazil',
        freva: 'Coffee Shop · Recife, Brazil',
        docetempero: 'Café & Bakery · Chapecó, Brazil',
        mbcoffee: 'Coffee Shop · Sobral, Brazil',
      },
    },
    processo: {
      rotulo: 'How it works',
      h2Antes: 'From audit to launch, in ',
      h2Destaque: '4 steps',
      h2Depois: '.',
      etapaContador: (n, total) => `Step ${n} of ${total}`,
      etapas: [
        {
          id: 'diagnostico',
          titulo: 'Free audit',
          texto:
            'We review how your business shows up today on Google, Instagram, and WhatsApp.',
        },
        {
          id: 'proposta',
          titulo: 'Tailored proposal',
          texto: 'You get a clear action plan and custom quote based on your audit.',
        },
        {
          id: 'criacao',
          titulo: 'Build & refinement',
          texto:
            'We build your site with your copy, photos, and offerings—refining every detail with you.',
        },
        {
          id: 'no-ar',
          titulo: 'Live launch',
          texto:
            'Your site goes live—fast on mobile and wired straight to your WhatsApp.',
        },
      ],
    },
    duvidas: {
      rotulo: 'FAQ',
      h2Antes: 'Questions local ',
      h2Destaque: 'owners',
      h2Depois: ' ask.',
      itens: [
        {
          pergunta: 'How much does a website cost?',
          resposta:
            'The setup cost is scoped during your free audit, based on what your business needs. Ongoing hosting and maintenance start at $39/month.',
        },
        {
          pergunta: 'How fast will my website be ready?',
          resposta:
            'Within 24 hours of your audit, once you share your basic business details.',
        },
        {
          pergunta: 'Does the free audit take long or carry any obligation?',
          resposta:
            "Quick and with zero obligation. We review how your business shows up on Google and mobile today, walk you through what we'd improve, and you only move forward if it makes sense.",
        },
        {
          pergunta: 'Does the WhatsApp button use an automated bot?',
          resposta:
            'Not by default—it opens a direct chat with your team so customers talk to a real person. If you need automated greetings or basic lead routing, we can include that in your proposal.',
        },
        {
          pergunta:
            'I already have Instagram or delivery apps. Why do I need a website?',
          resposta:
            'Social media and third-party apps rely on algorithms or take commissions. Your own website is your permanent storefront on Google: it builds credibility, showcases what you offer without distractions, and sends customers straight to your WhatsApp.',
        },
        {
          pergunta: 'Does it work well on mobile devices?',
          resposta:
            'Yes. Every page is designed mobile-first—right where most of your customers search and browse.',
        },
        {
          pergunta: 'Do I need all my photos and copy ready beforehand?',
          resposta:
            "It helps, but you don't need everything ready on day one. During the audit, we align on what you already have and what we'll help you put together.",
        },
      ],
    },
    diagnostico: {
      rotulo: 'Free website audit',
      h2Antes: 'Light up your ',
      h2Destaque: 'storefront',
      h2Depois: '.',
      texto:
        "Tell us how your business runs today. We'll review your online presence and send back what we'd build—with clear pricing tailored to your audit.",
      ctaPrincipal: 'Request audit on WhatsApp',
      ctaSecundario: 'See projects first',
    },
  },
};
