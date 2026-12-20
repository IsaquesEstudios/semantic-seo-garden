/** Fotografias reais do portfólio. Nunca incluir aqui imagens geradas por IA. */
const files = import.meta.glob<string>("../assets/fotos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

type Def = {
  w: number;
  h: number;
  widths: number[];
  alt: string;
  titulo: string;
  categoria: string;
  recorte?: number[];
};

const defs = {
  "bolsa-vermelha-franjas": {
    w: 922,
    h: 1691,
    widths: [480, 800, 922],
    recorte: [480, 900],
    alt: "Bolsa vermelha de tecido com dois pingentes de franja, fotografada em fundo branco",
    titulo: "Bolsa com franjas",
    categoria: "Bolsas e acessórios",
  },
  "bolsa-rosa-franjas": {
    w: 907,
    h: 1695,
    widths: [480, 800, 907],
    alt: "Bolsa rosa de tecido com dois pingentes de franja, fotografada em fundo branco",
    titulo: "Bolsa com franjas, variação rosa",
    categoria: "Bolsas e acessórios",
  },
  "bolsa-saco-azul-marinho": {
    w: 1086,
    h: 1551,
    widths: [480, 800, 1086],
    recorte: [480, 900],
    alt: "Bolsa saco azul-marinho com cordão preto, pérola e franja, em fundo branco",
    titulo: "Bolsa saco azul-marinho",
    categoria: "Bolsas e acessórios",
  },
  "bolsa-saco-vermelha": {
    w: 1164,
    h: 1773,
    widths: [480, 800, 1164],
    recorte: [480, 900],
    alt: "Bolsa saco vermelha com cordão trançado, pérola e franja, em fundo branco",
    titulo: "Bolsa saco vermelha",
    categoria: "Bolsas e acessórios",
  },
  "bolsa-veludo-bordo": {
    w: 752,
    h: 1949,
    widths: [480, 752],
    recorte: [480, 752],
    alt: "Bolsa de veludo bordô com alça curta, pedra e franja longa, em fundo branco",
    titulo: "Bolsa de veludo bordô",
    categoria: "Bolsas e acessórios",
  },
  "bolsa-veludo-preta": {
    w: 776,
    h: 1949,
    widths: [480, 776],
    recorte: [480, 776],
    alt: "Bolsa de veludo preto com alça curta, pedra e franja longa, em fundo branco",
    titulo: "Bolsa de veludo preto",
    categoria: "Bolsas e acessórios",
  },
  "frasco-suplemento-capsulas": {
    w: 1008,
    h: 1166,
    widths: [480, 800, 1008],
    alt: "Frasco de suplemento aberto, com a tampa apoiada e cápsulas vermelhas sobre fundo branco",
    titulo: "Suplemento em cápsulas",
    categoria: "Embalagens e suplementos",
  },
  "garrafa-termica-inox": {
    w: 1030,
    h: 1961,
    widths: [480, 800, 1030],
    alt: "Garrafa térmica de inox aberta, com a tampa preta e a alça de corda ao lado",
    titulo: "Garrafa térmica de inox",
    categoria: "Utilidades",
  },
  "fita-tecida-caramelo": {
    w: 2000,
    h: 1502,
    widths: [480, 800, 1200],
    alt: "Dois rolos de fita tecida na cor caramelo, com a trama do tecido em detalhe",
    titulo: "Fita tecida caramelo",
    categoria: "Têxteis e aviamentos",
  },
  "fita-tecida-marrom": {
    w: 2000,
    h: 1502,
    widths: [480, 800, 1200],
    alt: "Dois rolos de fita tecida marrom-escura, com brilho e trama visíveis",
    titulo: "Fita tecida marrom",
    categoria: "Têxteis e aviamentos",
  },
} satisfies Record<string, Def>;

export type FotoId = keyof typeof defs;

const url = (name: string) => files[`../assets/fotos/${name}.webp`];

export function foto(id: FotoId, recorte = false) {
  const d: Def = defs[id];
  const widths = recorte && d.recorte ? d.recorte : d.widths;
  const base = recorte && d.recorte ? `${id}-recorte` : id;
  return {
    ...d,
    src: url(`${base}-${widths[Math.min(1, widths.length - 1)]}`),
    srcSet: widths.map((w) => `${url(`${base}-${w}`)} ${w}w`).join(", "),
  };
}

export const todasAsFotos = Object.keys(defs) as FotoId[];
