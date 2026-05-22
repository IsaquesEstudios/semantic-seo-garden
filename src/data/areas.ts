export interface Area {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: "pinheiros",
    name: "Pinheiros",
    metaTitle: "Fotógrafo de Produtos em Pinheiros, São Paulo | Estúdio de Fotografia",
    metaDescription:
      "Fotografia profissional de produtos para marcas e e-commerces em Pinheiros. Estúdio próprio em São Paulo com atendimento na região.",
    description:
      "Atendemos marcas, agências e e-commerces sediados em Pinheiros com fotografia de produtos de alta performance e logística ágil dentro da região.",
    highlights: [
      "Logística rápida para retirada e devolução de produtos",
      "Atendimento presencial em agências e showrooms",
      "Cases com marcas de moda, beleza e gastronomia da região",
    ],
  },
  {
    slug: "vila-madalena",
    name: "Vila Madalena",
    metaTitle: "Fotógrafo de Produtos em Vila Madalena, São Paulo | Estúdio de Fotografia",
    metaDescription:
      "Estúdio fotográfico em Vila Madalena especializado em fotografia de produtos, comida, joias e e-commerce. Atendimento na região.",
    description:
      "Nosso estúdio está sediado na Vila Madalena e atende marcas, restaurantes e ateliês da região com fotografia técnica e editorial.",
    highlights: [
      "Estúdio próprio na Vila Madalena",
      "Parceria com restaurantes, ateliês e marcas independentes",
      "Possibilidade de captação em locação na região",
    ],
  },
  {
    slug: "itaim-bibi",
    name: "Itaim Bibi",
    metaTitle: "Fotógrafo de Produtos no Itaim Bibi, São Paulo | Estúdio de Fotografia",
    metaDescription:
      "Fotografia profissional de produtos, joias e still para marcas premium do Itaim Bibi. Estúdio em São Paulo com cobertura na região.",
    description:
      "Atendemos marcas premium do Itaim Bibi com fotografia de produtos, joalheria e still publicitário de alto padrão.",
    highlights: [
      "Cobertura para marcas de luxo, joalheria e relojoaria",
      "Atendimento a agências e holdings da região",
      "Logística com protocolo de segurança para peças de alto valor",
    ],
  },
  {
    slug: "moema",
    name: "Moema",
    metaTitle: "Fotógrafo de Produtos em Moema, São Paulo | Estúdio de Fotografia",
    metaDescription:
      "Fotografia profissional de produtos para marcas, restaurantes e e-commerces em Moema. Estúdio em São Paulo com atendimento na região.",
    description:
      "Atendemos restaurantes, marcas de beleza e e-commerces em Moema com fotografia gastronômica e de produtos para campanhas e catálogo.",
    highlights: [
      "Fotografia gastronômica para restaurantes da região",
      "Produção em escala para e-commerces locais",
      "Atendimento ágil em todo bairro de Moema",
    ],
  },
];

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
