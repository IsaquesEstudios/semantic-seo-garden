import motosImg from "@/assets/specialty-motos.jpg";
import foodImg from "@/assets/specialty-food.jpg";
import ecommerceImg from "@/assets/specialty-ecommerce.jpg";
import productsImg from "@/assets/specialty-products.jpg";
import jewelryImg from "@/assets/specialty-jewelry.jpg";
import stillImg from "@/assets/specialty-still.jpg";

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  hero: string;
  number: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  process: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "fotografo-de-motos",
    image: motosImg,
    imageAlt: "Motocicleta fotografada em estúdio com iluminação controlada",
    name: "Fotógrafo de Motos",
    shortName: "Motocicletas",
    number: "01",
    h1: "Fotógrafo de motos para marcas, revendas e campanhas",
    metaTitle: "Fotógrafo de Motos em São Paulo | Stúdio Lume",
    metaDescription:
      "Fotografia profissional de motos com controle absoluto de luz, reflexos e volumes metálicos. Imagens para campanhas, revendas e e-commerce.",
    hero: "Captura de volumes e reflexos metálicos com precisão industrial — para campanhas, revendas e catálogos.",
    deliverables: [
      "Imagens de estúdio em fundo controlado",
      "Detalhes técnicos (motor, escapamento, painéis)",
      "Versões em 3/4, lateral e frontal padronizadas",
      "Entregas otimizadas para web e impressão",
    ],
    process: [
      { title: "Briefing técnico", description: "Alinhamento de ângulos, ambientação e referências visuais." },
      { title: "Pré-produção", description: "Montagem de set, calibração de luz e preparação da moto." },
      { title: "Captura", description: "Sessão fotográfica em médio formato com foco empilhado quando necessário." },
      { title: "Pós-produção", description: "Tratamento de reflexos, limpeza de fundo e versionamento." },
    ],
    faq: [
      {
        question: "Vocês fotografam motos no próprio estúdio?",
        answer:
          "Sim. Nosso estúdio em São Paulo é dimensionado para receber motocicletas de qualquer porte, com infraestrutura completa de iluminação.",
      },
      {
        question: "É possível fotografar em locação externa?",
        answer:
          "Sim. Realizamos sessões em locações controladas (pistas, garagens, ambientes urbanos) com equipamento portátil de alta performance.",
      },
    ],
  },
  {
    slug: "fotografo-de-comida",
    image: foodImg,
    imageAlt: "Prato gourmet fotografado em estúdio para campanha",
    name: "Fotógrafo de Comida",
    shortName: "Gastronomia",
    number: "02",
    h1: "Fotógrafo de comida e gastronomia para restaurantes e marcas",
    metaTitle: "Fotógrafo de Comida em São Paulo | Stúdio Lume",
    metaDescription:
      "Fotografia gastronômica com texturas naturais e iluminação editorial. Ideal para cardápios, delivery, embalagens e campanhas de marca.",
    hero: "Texturas e cores naturais sob iluminação suave e direcional — para restaurantes, marcas e publicações.",
    deliverables: [
      "Imagens para cardápio digital e impresso",
      "Conteúdo para delivery e marketplaces",
      "Still de embalagens e produtos finais",
      "Versões em formatos sociais (1:1, 4:5, 9:16)",
    ],
    process: [
      { title: "Curadoria do menu", description: "Seleção dos pratos prioritários e definição de estilo." },
      { title: "Food styling", description: "Trabalho conjunto com chef ou stylist para acabamento visual." },
      { title: "Captura", description: "Iluminação direcional para destacar texturas e cores reais." },
      { title: "Pós-produção", description: "Tratamento de cor fiel ao produto, sem distorções." },
    ],
    faq: [
      {
        question: "Vocês trabalham com food stylist?",
        answer:
          "Sim. Temos parceria com food stylists profissionais ou trabalhamos diretamente com o chef do restaurante.",
      },
      {
        question: "Quantos pratos cabem em uma diária?",
        answer:
          "Em média, fotografamos de 8 a 15 pratos por diária, dependendo da complexidade da composição.",
      },
    ],
  },
  {
    slug: "fotografo-de-produtos-para-site",
    image: ecommerceImg,
    imageAlt: "Produto fotografado em fundo branco para e-commerce",
    name: "Fotógrafo de Produtos para Site",
    shortName: "E-commerce",
    number: "03",
    h1: "Fotógrafo de produtos para site e e-commerce",
    metaTitle: "Fotógrafo de Produtos para Site e E-commerce | Stúdio Lume",
    metaDescription:
      "Fotografia padronizada e em alta produção para e-commerces, marketplaces e catálogos digitais. Fundo branco, ambientadas e detalhes.",
    hero: "Produção em escala com padronização rigorosa para e-commerces, marketplaces e catálogos digitais.",
    deliverables: [
      "Fundo branco recortado (PNG)",
      "Imagens ambientadas com proposta de uso",
      "Detalhes técnicos e zoom",
      "Pacote otimizado para web (WebP/AVIF)",
    ],
    process: [
      { title: "Padronização", description: "Definição de grid, ângulos e escalas para toda a coleção." },
      { title: "Captura em lote", description: "Operação em estúdio com fluxo otimizado para alto volume." },
      { title: "Tratamento", description: "Recorte, ajuste de cor e exportação em múltiplos formatos." },
      { title: "Entrega", description: "Arquivos organizados por SKU prontos para upload." },
    ],
    faq: [
      {
        question: "Vocês entregam imagens já recortadas?",
        answer: "Sim. Entregamos PNG com fundo transparente e/ou JPG/WebP em fundo branco padronizado.",
      },
      {
        question: "Qual o prazo médio de entrega?",
        answer:
          "Entre 7 e 15 dias úteis após a captura, dependendo do volume e do tipo de tratamento solicitado.",
      },
    ],
  },
  {
    slug: "fotografo-de-produtos",
    image: productsImg,
    imageAlt: "Produto fotografado em estúdio com luz dirigida",
    name: "Fotógrafo de Produtos",
    shortName: "Produtos",
    number: "04",
    h1: "Fotógrafo de produtos para marcas e campanhas publicitárias",
    metaTitle: "Fotógrafo de Produtos em São Paulo | Stúdio Lume",
    metaDescription:
      "Fotografia de produtos com direção de arte, iluminação editorial e tratamento técnico. Para campanhas, embalagens e mídia paga.",
    hero: "Direção de arte e iluminação editorial para colocar o produto como protagonista da comunicação.",
    deliverables: [
      "Imagens para campanhas e mídia paga",
      "Still e ambientadas com direção de arte",
      "Imagens para embalagem e KV",
      "Tratamento de cor referenciado em Pantone",
    ],
    process: [
      { title: "Direção de arte", description: "Construção do conceito visual com a marca." },
      { title: "Produção de set", description: "Cenografia, cores e materiais conforme o conceito." },
      { title: "Captura", description: "Iluminação cinematográfica e precisão de detalhes." },
      { title: "Pós-produção", description: "Composição, retoque e calibração final." },
    ],
    faq: [
      {
        question: "Vocês oferecem direção de arte?",
        answer: "Sim. Trabalhamos do conceito à imagem final, incluindo moodboard, set design e tratamento.",
      },
      {
        question: "É possível usar as imagens em mídia paga?",
        answer: "Sim. Todas as licenças de uso são definidas em contrato conforme o canal de veiculação.",
      },
    ],
  },
  {
    slug: "fotografo-de-joias",
    image: jewelryImg,
    imageAlt: "Joia fotografada em macro com brilho controlado",
    name: "Fotógrafo de Joias",
    shortName: "Joalheria",
    number: "05",
    h1: "Fotógrafo de joias e relógios com macro de alta precisão",
    metaTitle: "Fotógrafo de Joias e Relógios | Stúdio Lume",
    metaDescription:
      "Macro fotografia de joias, relógios e acessórios de luxo. Foco empilhado, controle de reflexos e fidelidade absoluta de cor.",
    hero: "Macro fotografia com foco empilhado para máxima nitidez em metais, gemas e detalhes preciosos.",
    deliverables: [
      "Macro com foco empilhado (focus stacking)",
      "Imagens em fundo neutro e ambientadas",
      "Detalhes de cravação, gravação e acabamento",
      "Versões para e-commerce e catálogo impresso",
    ],
    process: [
      { title: "Preparação", description: "Limpeza, polimento e checagem das peças sob luz controlada." },
      { title: "Captura macro", description: "Lentes macro e focus stacking para nitidez extrema." },
      { title: "Controle de reflexos", description: "Polarização e máscaras de luz para metais e pedras." },
      { title: "Tratamento", description: "Ajustes de cor e brilho mantendo a fidelidade ao real." },
    ],
    faq: [
      {
        question: "Vocês fotografam joias na própria empresa do cliente?",
        answer:
          "Sim, para peças de alto valor que não podem ser deslocadas. Levamos estúdio móvel completo.",
      },
      {
        question: "Trabalham com peças de alto valor?",
        answer:
          "Sim. Temos protocolo de segurança e seguro de responsabilidade para peças de alto valor agregado.",
      },
    ],
  },
  {
    slug: "fotografo-still",
    image: stillImg,
    imageAlt: "Still de produto em estúdio com composição editorial",
    name: "Fotógrafo Still",
    shortName: "Still Life",
    number: "06",
    h1: "Fotógrafo still para campanhas editoriais e publicidade",
    metaTitle: "Fotógrafo Still em São Paulo | Stúdio Lume",
    metaDescription:
      "Still life conceitual e publicitário com direção de arte e iluminação cinematográfica. Para campanhas, editoriais e branding.",
    hero: "Still life conceitual com direção de arte cinematográfica — para campanhas, editoriais e branding.",
    deliverables: [
      "Composições conceituais com set design",
      "Iluminação cinematográfica",
      "Imagens em alta resolução para impressão",
      "Versões adaptadas para mídia digital",
    ],
    process: [
      { title: "Conceito", description: "Desenvolvimento de moodboard e direção visual." },
      { title: "Set design", description: "Construção de cenário com materiais, cores e texturas." },
      { title: "Captura", description: "Iluminação controlada para máxima carga narrativa." },
      { title: "Pós-produção", description: "Composição e refinamento final em alta resolução." },
    ],
    faq: [
      {
        question: "Vocês criam o conceito ou seguem um briefing?",
        answer: "Ambos. Podemos criar do zero ou interpretar o briefing da agência ou marca.",
      },
      {
        question: "Trabalham com agências de publicidade?",
        answer: "Sim. Temos experiência com grandes agências em todo o ciclo de produção.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
