export interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
  flareColor: string;
}

export interface Advisor {
  name: string;
  description: string;
}

export interface ServiceItem {
  name: string;
  title?: string;
  text: string;
  additionalText?: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  navigation: {
    expertise: string;
    work: string;
    team: string;
    careers: string;
    contact: string;
  };
  hero: {
    words: string[];
    description: string;
  };
  dna: {
    heading: string;
    text: string;
  };
  strategy: {
    heading: string;
    text: string;
  };
  services: ServiceItem[];
  process: {
    heading: string;
    text: string;
  };
  clients: {
    title: string;
    featuredIn: string;
  };
  team: {
    title: string;
    text: string;
    members: TeamMember[];
  };
  advisors: {
    title: string;
    list: Advisor[];
  };
  careers: {
    title: string;
    inactiveText: string;
  };
}

export const content: SiteContent = {
  meta: {
    title: "Vivid+Co | Agência Full-Service e Consultoria Estratégica",
    description: "Uma agência full-service e consultoria estratégica que faz parceria com visionários para resolver seus desafios mais complexos."
  },
  navigation: {
    expertise: "Especialidades",
    work: "Clientes",
    team: "Time",
    careers: "Carreiras",
    contact: "Contato"
  },
  hero: {
    words: ["Storytellers", "Estrategistas", "Criativos", "Marketers", "Tecnólogos", "Vivid+Co"],
    description: "Uma agência de serviço completo e parceira de consultoria estratégica que trabalha ao lado de líderes visionários para solucionar seus desafios mais complexos."
  },
  dna: {
    heading: "Juntar as peças está em nosso DNA",
    text: "Construir o valor da marca é a nossa única missão."
  },
  strategy: {
    heading: "Estratégia sem clareza, relações públicas sem propósito e criatividade sem identidade simplesmente não funcionam",
    text: "Adotamos uma abordagem integrada porque não existe uma fórmula mágica para construir uma marca de sucesso."
  },
  services: [
    {
      name: "Estratégia",
      title: "Planejamento e Execução",
      text: "Tudo começa com um plano claro. Trabalhamos com nossos clientes para analisar seus negócios, esclarecer a estratégia e repensar processos para melhor executar sua missão corporativa.",
      additionalText: "Propósito + Posicionamento de Marca\nEstratégia de Go-to-Market\nEstratégia de Vendas + Receita\nEstratégia de M&A + Captação de Recursos\nDesign Organizacional + Operacional\nInsights de Mercado + Analytics"
    },
    {
      name: "Comunicação + Marketing",
      title: "Narrativas com Impacto",
      text: "Reputação e relacionamentos importam. Ajudamos nossos clientes a moldar suas narrativas e se conectar com o público certo — a mídia, clientes, investidores e demais stakeholders.",
      additionalText: "Desenvolvimento de Mensagens + Conteúdo\nRelações com a Mídia\nRelações com Investidores\nGestão de Crise + Reputação\nComunicação Interna\nProgramação de Eventos\nMarketing Experiencial\nMarketing de Influenciadores\nEstratégia Digital"
    },
    {
      name: "Criatividade",
      title: "Design e Inovação",
      text: "Inovamos por meio da criatividade. Nossa equipe criativa colabora em todas as facetas do nosso trabalho para moldar marcas transformadoras e criar experiências digitais inesquecíveis.",
      additionalText: "Identidade de Marca\nDesign de Produto + UI/UX\nFilme + Motion Graphics\nCampanhas Publicitárias\nDesign Digital\nDesign Editorial\nVisualização de Dados"
    }
  ],
  process: {
    heading: "Nosso processo não convencional gera resultados extraordinários",
    text: "Usamos nossa criatividade, experiência e tecnologia para impulsionar resultados. E também temos a capacidade de investir capital."
  },
  clients: {
    title: "Nossos clientes",
    featuredIn: "Destaques na mídia"
  },
  team: {
    title: "Nosso time",
    text: "Somos uma equipe diversa de especialistas de domínio e solucionadores de problemas focados em resultados reais.",
    members: [
      {
        name: "Caitlin Kelly",
        role: "Sócia-Fundadora",
        description: "Caitlin lidera nossas equipes de marketing, relações públicas e gestão de clientes. Ela tem 15 anos de experiência em marketing e comunicações nos setores de tecnologia, mídia e finanças. Anteriormente, Caitlin ocupou um cargo sênior na MediaLink, assessorando empresas Fortune 100 em estratégias de crescimento, marketing e comunicações, e supervisionou as comunicações na PubMatic, liderando-as nas rodadas de financiamento antes do IPO. Ela é membro do conselho da Seção de Nova York da Sociedade de Relações Públicas da América (PRSA). Caitlin formou-se na College of Charleston, que frequentou com uma bolsa de estudos.",
        image: "/assets/images/Caitlin_Kelly.jpg",
        flareColor: "#AD00FF"
      },
      {
        name: "Neel Shah",
        role: "Sócio-Fundador",
        description: "Neel lidera nossas equipes de estratégia, criação e tecnologia. Ele fundou sua primeira empresa de software no ensino médio e a vendeu em 2001 durante a faculdade. Por 15 anos, Neel trabalhou na gestão de investimentos, onde construiu e escalou empresas e plataformas em diversos setores. Ele prestou consultoria e investiu em rodadas sementes de várias empresas de tecnologia, incluindo a Compass. Neel formou-se na Wharton School da Universidade da Pensilvânia e possui mestrado pela London School of Economics, onde se formou em primeiro lugar de sua classe. Atualmente, ele faz parte do conselho de administração da Maergo e também é membro do conselho curador do Museu da Cidade de Nova York.",
        image: "/assets/images/Neel_Shah.jpg",
        flareColor: "#00E1FF"
      },
      {
        name: "Drew Lord",
        role: "Operações",
        description: "Drew gerencia a organização diária e as necessidades operacionais em todos os aspectos do negócio. Ele coordena a equipe no gerenciamento e acompanhamento das prioridades internas e apoia os fundadores fazendo a ponte entre clientes, editores e outros parceiros externos. Antes de ingressar na Vivid+Co, Drew ocupou cargos nas funções de políticas e comunicações em empresas multinacionais de finanças e tecnologia corporativa. Ele é bacharel pela Universidade Cornell.",
        image: "/assets/images/Drew_Lord.jpg",
        flareColor: "#00FF66"
      },
      {
        name: "Rocky Choi",
        role: "Direção Criativa",
        description: "Rocky supervisiona todo o trabalho criativo e de design. Ele tem ampla experiência como designer de UI/UX e passou anos como artista de estúdio. Rocky é bacharel em artes visuais pela Universidade Brown e também estudou na Rhode Island School of Design.",
        image: "/assets/images/Rocky_Choi.jpg",
        flareColor: "#FF0077"
      },
      {
        name: "Pranjal Deep",
        role: "Design",
        description: "Pranjal colabora entre grupos funcionais para traduzir conceitos criativos em design de produto prático. Ele se formou em engenharia pela BITS Pilani na Índia e possui mestrado pela Parsons School of Design.",
        image: "/assets/images/Pranjal_Deep.jpg",
        flareColor: "#FFBB00"
      }
    ]
  },
  advisors: {
    title: "Conselheiros + Investidores Notáveis",
    list: [
      {
        name: "Wenda Harris Millard",
        description: "Wenda é uma pioneira da mídia com mais de 20 anos de experiência em publicações, seguidos por 20 anos na invenção da indústria de mídia digital — primeiro como membro fundadora da equipe executiva da DoubleClick e mais tarde como diretora de vendas do Yahoo!, onde construiu a equipe de vendas número 1 em mídia e é amplamente creditada por estabelecer a publicidade de marca na web. Após o Yahoo!, Wenda foi co-CEO da Martha Stewart Living Omnimedia e, mais recentemente, vice-presidente da MediaLink. Ela foi presidente da Interactive Advertising Bureau, ex-presidente do Advertising Club de Nova York e atuou nos conselhos do Ad Council e da American Advertising Federation (AAF). Wenda recebeu vários prêmios da indústria em publicidade, incluindo ser nomeada pela Ad Age como uma das '100 Mulheres Mais Influentes na Publicidade nos Últimos 100 Anos' e ser integrada ao Hall da Fama da Publicidade da AAF, a maior honraria do setor."
      },
      {
        name: "Cathie Black",
        description: "Cathie é uma pioneira do setor editorial que atuou como presidente do conselho e presidente da Hearst Magazines de 1996 a 2010, onde supervisionou as operações impressas e digitais, coordenou a expansão global de mais de 200 publicações e lançou alguns de seus títulos de maior sucesso. Antes da Hearst, Cathie liderou a Newspaper Association of America (agora News Media Alliance) e atuou como presidente e editora do USA Today, tornando-o o jornal número 1 do país. Ela fez parte de conselhos de várias empresas, incluindo Coca-Cola, IBM, Gannett Co., PubMatic e Hearst. Cathie é membro do Council on Foreign Relations, autora do livro best-seller 'Basic Black' e apareceu nas listas da Forbes e da Fortune das mulheres mais poderosas do mundo dos negócios em várias ocasiões."
      },
      {
        name: "Mike Perlis",
        description: "Mike é um executivo e inovador do setor de mídia com profunda experiência liderando uma ampla gama de marcas de conteúdo e multimídia. Ele foi o primeiro CEO não familiar a dirigir a Forbes Media e liderou sua transição para produtos digitais e de tecnologia, resultando na venda de sua participação majoritária para investidores de Hong Kong em 2014. Antes da Forbes, Mike foi sócio geral da SoftBank Capital por 10 anos, onde se especializou em startups de conteúdo digital com investimentos notáveis que incluem BuzzFeed, HuffPost (vendido para a AOL), GSI Commerce (vendido para o eBay) e Associated Content (vendido para o Yahoo!). Antes de ingressar na SoftBank, Mike atuou como presidente e CEO de Ziff Davis Publishing até sua venda em 2000. No início de sua carreira, ele dirigiu várias publicações, incluindo GQ, Playboy, Runner's World e Men's Health. Atualmente, Mike atua nos conselhos da Condé Nast, IDG e da Newhouse School of Public Communications da Universidade de Syracuse."
      }
    ]
  },
  careers: {
    title: "Valorizamos inovação + colaboração + execução",
    inactiveText: "Estamos sempre em busca de pessoas talentosas, inovadoras e motivadas para se juntar ao nosso time em crescimento. Se você compartilha dos nossos valores, entre em contato."
  }
};
