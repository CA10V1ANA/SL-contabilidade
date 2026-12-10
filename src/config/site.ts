export type ServiceTopic = "opening" | "accounting" | "coworking" | "consulting";
export type ContactTopic = "general" | ServiceTopic;
export type Unit = { city: string; state: string; address?: string; hours?: string; mapUrl?: string };
export type SiteImage = { src: string; alt: string; width: number; height: number; caption: string; source: string; badge?: string; title?: string; subtitle?: string };
export type Service = { id: ServiceTopic; number: string; title: string; description: string; examples: string[]; action: string };
export type DiagnosticTrack = {
  id: ServiceTopic;
  moment: string;
  shortLabel: string;
  summary: string;
  recommendation: string;
  deliverables: string[];
  ctaLabel: string;
};
export type BrandPillarSlide = {
  id: string;
  number: string;
  title: string;
  text: string;
  image: SiteImage;
};
export type SiteConfig = {
  name: string;
  tagline: string;
  instagram: string;
  whatsapp?: string;
  messages: Record<ContactTopic, string>;
  units: Unit[];
  services: Service[];
  diagnosticTracks: DiagnosticTrack[];
  images: { hero: SiteImage; pillars: BrandPillarSlide[]; coworking: SiteImage[] };
  faq: { question: string; answer: string }[];
};

export const site: SiteConfig = {
  name: "SL Contabilidade & Coworking",
  tagline: "Contabilidade estratégica, gestão e espaços para conectar ideias e negócios.",
  instagram: "https://www.instagram.com/slcontabilidadeof/",
  // Apenas número confirmado como WhatsApp, no formato internacional, sem símbolos.
  whatsapp: "558533364534",
  messages: {
    general: "Olá, SL! Gostaria de conversar sobre as necessidades do meu negócio.",
    opening: "Olá, SL! Gostaria de orientação para abrir minha empresa.",
    accounting: "Olá, SL! Gostaria de conhecer os serviços contábeis e solicitar uma proposta.",
    coworking: "Olá, SL! Gostaria de consultar a disponibilidade de endereço fiscal ou sala de reunião.",
    consulting: "Olá, SL! Gostaria de conversar sobre consultoria empresarial e gestão para meu negócio.",
  },
  units: [
    { city: "Horizonte", state: "CE", address: "Av. Juvenal de Castro, 316 · Centro", hours: "Segunda a sexta, das 8h às 17h" },
    { city: "Pacajus", state: "CE", address: "Rua Poeta Pedro Cesario, 212 · Centro", hours: "Segunda a sexta, das 8h às 17h" },
  ],
  services: [
    {
      id: "opening",
      number: "01",
      title: "Abrir minha empresa",
      description: "Orientação estratégica para organizar os primeiros passos da formalização, definir o melhor enquadramento e começar com segurança jurídica e tributária.",
      examples: ["Abertura de empresa", "Enquadramento tributário", "Orientação inicial"],
      action: "Vamos tirar sua ideia do papel",
    },
    {
      id: "accounting",
      number: "02",
      title: "Cuidar da contabilidade",
      description: "Suporte contábil, fiscal, tributário e de departamento pessoal com tecnologia, agilidade e leitura clara dos números da sua empresa.",
      examples: ["Contabilidade completa", "Fiscal e tributário", "Departamento pessoal", "Imposto de Renda"],
      action: "Converse sobre sua contabilidade",
    },
    {
      id: "coworking",
      number: "03",
      title: "Conhecer o coworking",
      description: "Ambientes corporativos modernos para reuniões, atendimento a clientes, endereço fiscal e conexões que impulsionam o seu negócio.",
      examples: ["Endereço fiscal", "Sala de reunião", "Disponibilidade por unidade"],
      action: "Encontre seu próximo espaço",
    },
    {
      id: "consulting",
      number: "04",
      title: "Consultoria empresarial",
      description: "Apoio consultivo em organização financeira, planejamento tributário e visão de gestão para empresas que querem crescer com previsibilidade.",
      examples: ["Planejamento tributário", "Gestão financeira", "Apoio à tomada de decisão"],
      action: "Falar sobre consultoria empresarial",
    },
  ],
  diagnosticTracks: [
    {
      id: "opening",
      moment: "Quero abrir minha empresa",
      shortLabel: "Abertura de CNPJ",
      summary: "Estruturação completa para sair do papel sem burocracia e já nascer no regime tributário adequado.",
      recommendation: "Trilha de Formalização SL",
      deliverables: ["Análise da atividade e porte ideal", "Orientação documental e societária", "Acompanhamento com equipe dedicada"],
      ctaLabel: "Iniciar triagem de abertura",
    },
    {
      id: "accounting",
      moment: "Já tenho empresa e quero evoluir",
      shortLabel: "Contabilidade Estratégica",
      summary: "Troque a contabilidade burocrática por uma operação moderna, próxima e orientada ao crescimento da sua empresa.",
      recommendation: "Operação Contábil Completa SL",
      deliverables: ["Rotina contábil, fiscal e trabalhista", "Atendimento consultivo e ágil", "Organização tributária contínua"],
      ctaLabel: "Solicitar diagnóstico contábil",
    },
    {
      id: "consulting",
      moment: "Busco gestão e consultoria",
      shortLabel: "Consultoria Empresarial",
      summary: "Clareza nos indicadores, revisão tributária e suporte especializado para decisões estratégicas do negócio.",
      recommendation: "Consultoria & Gestão SL",
      deliverables: ["Revisão de estratégia fiscal", "Apoio à organização financeira", "Acompanhamento próximo da gestão"],
      ctaLabel: "Conversar sobre consultoria",
    },
    {
      id: "coworking",
      moment: "Preciso de espaço ou endereço fiscal",
      shortLabel: "Coworking & Salas",
      summary: "Estrutura executiva para receber clientes, realizar reuniões e formalizar seu endereço comercial em Horizonte ou Pacajus.",
      recommendation: "Espaços & Endereço Fiscal SL",
      deliverables: ["Endereço fiscal regularizado", "Salas de reunião equipadas", "Ambiente profissional para conexões"],
      ctaLabel: "Consultar espaços disponíveis",
    },
  ],
  images: {
    hero: {
      src: "/images/hero-space.webp",
      alt: "Ambiente corporativo moderno em vidro com iluminação dourada e sala de reunião executiva da marca SL Contabilidade e Coworking, em imagem conceitual",
      width: 1280,
      height: 720,
      caption: "Imagem conceitual · identidade SL Contabilidade & Coworking",
      source: "SL Contabilidade & Coworking",
    },
    pillars: [
      {
        id: "contabilidade-estrategica",
        number: "01",
        title: "Contabilidade estratégica",
        text: "Leitura clara dos números para orientar decisões seguras em cada fase da empresa.",
        image: {
          src: "/images/sl-contabilidade-estrategica.webp",
          alt: "Consultor financeiro e empresários analisando indicadores estratégicos em notebook em sala executiva moderna com detalhes azul-marinho e iluminação dourada",
          width: 1024,
          height: 571,
          caption: "Imagem ilustrativa · identidade SL Contabilidade & Coworking",
          source: "SL Contabilidade & Coworking",
        },
      },
      {
        id: "rotina-moderna",
        number: "02",
        title: "Rotina moderna e ágil",
        text: "Processos digitais integrados e triagem rápida pelo WhatsApp, sem burocracia desnecessária.",
        image: {
          src: "/images/sl-rotina-moderna.webp",
          alt: "Empreendedor moderno trabalhando com agilidade em notebook e smartphone em estação executiva contemporânea com acabamento azul-marinho e frisos dourados",
          width: 1024,
          height: 571,
          caption: "Imagem ilustrativa · identidade SL Contabilidade & Coworking",
          source: "SL Contabilidade & Coworking",
        },
      },
      {
        id: "gestao-estrutura",
        number: "03",
        title: "Gestão & estrutura juntos",
        text: "Contabilidade, consultoria empresarial e ambientes executivos sob a mesma marca.",
        image: {
          src: "/images/sl-gestao-estrutura.webp",
          alt: "Sala executiva e ambiente corporativo integrado em vidro com luminárias douradas, painéis azul-marinho e profissionais reunidos",
          width: 1024,
          height: 571,
          caption: "Imagem ilustrativa · identidade SL Contabilidade & Coworking",
          source: "SL Contabilidade & Coworking",
        },
      },
      {
        id: "proximidade-real",
        number: "04",
        title: "Proximidade real",
        text: "Atendimento consultivo com presença física em Horizonte e Pacajus.",
        image: {
          src: "/images/sl-proximidade-real.webp",
          alt: "Consultor e cliente em conversa acolhedora e consultiva à mesa em lounge executivo moderno com café e caderno de anotações",
          width: 1024,
          height: 571,
          caption: "Imagem ilustrativa · identidade SL Contabilidade & Coworking",
          source: "SL Contabilidade & Coworking",
        },
      },
    ],
    coworking: [
      {
        src: "/images/coworking-suite.webp",
        alt: "Ambiente moderno de coworking com estações de trabalho e sala de reunião em vidro, em fotografia ilustrativa",
        width: 1376,
        height: 768,
        caption: "Imagem ilustrativa · não representa as instalações da SL",
        source: "SL Contabilidade & Coworking",
        badge: "Sala de reunião",
        title: "Salas de Reunião & Estações",
        subtitle: "Estrutura corporativa para encontros estratégicos, apresentações e foco produtivo.",
      },
      {
        src: "/images/coworking-lounge.webp",
        alt: "Recepção corporativa e lounge de negócios com acabamento moderno em azul marinho e iluminação dourada, em fotografia ilustrativa",
        width: 1376,
        height: 768,
        caption: "Imagem ilustrativa · não representa as instalações da SL",
        source: "SL Contabilidade & Coworking",
        badge: "Endereço fiscal",
        title: "Recepção, Lounge & Endereço Fiscal",
        subtitle: "Credibilidade empresarial e espaço preparado para receber clientes e conectar negócios.",
      },
    ],
  },
  faq: [
    { question: "Como conversar com a equipe?", answer: "Use qualquer botão de atendimento do site ou escolha sua necessidade na seção de soluções. Você pode informar rapidamente o contexto e a unidade desejada antes de abrir a conversa no WhatsApp." },
    { question: "Como solicitar uma proposta?", answer: "Selecione o serviço de seu interesse ou fale direto com a SL pelo WhatsApp informando sua atividade e momento da empresa. A equipe analisa sua demanda e apresenta a proposta mais adequada." },
    { question: "Como conhecer o coworking?", answer: "Fale com a SL para consultar as opções de endereço fiscal e sala de reunião, a unidade de atendimento e a possibilidade de uma visita. O contato é uma solicitação de informações, não uma reserva." },
    { question: "Os serviços estão disponíveis nas duas cidades?", answer: "A SL atua com unidades em Horizonte e Pacajus. Consulte a equipe sobre o serviço e a unidade de seu interesse para confirmar disponibilidade e formato de atendimento." },
  ],
};

export function hasWhatsApp() {
  return !!site.whatsapp && /^[1-9]\d{7,14}$/.test(site.whatsapp);
}

export function contactHref(topic: ContactTopic = "general", unitCity?: string) {
  if (!hasWhatsApp()) return "#contato";
  const baseMessage = site.messages[topic];
  const fullMessage = unitCity ? `${baseMessage}\n• Unidade de interesse: ${unitCity}` : baseMessage;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(fullMessage)}`;
}

export const navigation = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#a-sl", label: "A SL" },
  { href: "#coworking", label: "Coworking" },
  { href: "#contato", label: "Contato" },
];

export function formatIndex(value: number) {
  return String(value).padStart(2, "0");
}

export function slugifyUnit(city: string) {
  const slug = city
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || "unidade";
}

export function unitMapHref(unit: Unit) {
  if (unit.mapUrl) return unit.mapUrl;
  if (!unit.address) return undefined;
  const address = unit.address.replace(" · ", ", ");
  const query = encodeURIComponent(`${address}, ${unit.city} - ${unit.state}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
