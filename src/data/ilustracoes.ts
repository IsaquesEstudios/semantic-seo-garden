/**
 * Imagens ilustrativas das páginas, do Pexels (uso comercial livre).
 * Não são trabalhos nossos: os trabalhos reais ficam em fotos.ts e aparecem só em blocos de portfólio.
 * Arquivos em src/assets/ilustra, no padrão <id>-<largura>.webp.
 */
const files = import.meta.glob<string>("../assets/ilustra/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

type Def = { w: number; h: number; widths: number[]; alt: string; autor: string; fonte: string };

const defs = {
  "frasco-chuva": {
    w: 1600,
    h: 1068,
    widths: [480, 800, 1200, 1600],
    alt: "Frasco de perfume fosco com líquido verde-claro, coberto de gotas, em fundo escuro",
    autor: "Mikhail Nilov",
    fonte: "https://www.pexels.com/photo/glass-bottle-beside-the-green-plant-7814726/",
  },
  "frasco-pedra": {
    w: 1920,
    h: 1281,
    widths: [480, 800, 1200, 1920],
    alt: "Frasco fosco apoiado em uma pedra, com gotas de água e luz lateral",
    autor: "Mikhail Nilov",
    fonte: "https://www.pexels.com/photo/a-perfume-bottle-7814722/",
  },
  veludo: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Veludo vermelho com dobras marcadas pela luz lateral",
    autor: "Sydney Sang",
    fonte: "https://www.pexels.com/photo/luxurious-red-velvet-fabric-drape-pattern-36305726/",
  },
  metal: {
    w: 1600,
    h: 1068,
    widths: [480, 800, 1200, 1600],
    alt: "Garrafa de inox com faixa de luz vertical, cercada de gelo, em fundo preto",
    autor: "Mikhail Nilov",
    fonte:
      "https://www.pexels.com/photo/stainless-steel-flask-on-a-surface-with-ice-cubes-7815024/",
  },
  rotulo: {
    w: 1000,
    h: 1499,
    widths: [480, 800, 1000],
    alt: "Frasco âmbar com rótulo branco liso em fundo claro",
    autor: "Priscila Caetano",
    fonte: "https://www.pexels.com/photo/beauty-product-in-a-dispenser-bottle-15766704/",
  },
  trama: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Detalhe ampliado da trama de um tecido preto",
    autor: "Matheus Bertelli",
    fonte: "https://www.pexels.com/photo/close-up-of-black-woven-fabric-texture-31853351/",
  },
  ecommerce: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Bolsa e sapato claros sobre blocos brancos, em fundo branco",
    autor: "Mohaned tamzini",
    fonte: "https://www.pexels.com/photo/display-of-elegant-white-leather-purse-and-heel-17938771/",
  },
  publicitaria: {
    w: 1600,
    h: 1068,
    widths: [480, 800, 1200, 1600],
    alt: "Frasco de perfume entre flores coloridas e gotas de água",
    autor: "Mikhail Nilov",
    fonte: "https://www.pexels.com/photo/flowers-on-the-table-7814535/",
  },
  bolsas: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Bolsa de couro vermelha e caramelo em fundo azul",
    autor: "Miguel Guerra",
    fonte: "https://www.pexels.com/photo/contraste-27820201/",
  },
  embalagens: {
    w: 1100,
    h: 1375,
    widths: [480, 800, 1100],
    alt: "Pote de suplemento com rótulo branco em fundo rosa",
    autor: "Supplements On Demand",
    fonte: "https://www.pexels.com/photo/gummy-bears-in-plastic-bottle-14433551/",
  },
  texteis: {
    w: 1600,
    h: 901,
    widths: [480, 800, 1200, 1600],
    alt: "Rolos de tecido vermelhos, laranja, amarelos e cinza empilhados",
    autor: "Don Horror",
    fonte: "https://www.pexels.com/photo/colorful-rolled-fabrics-displayed-in-market-37271028/",
  },
  still: {
    w: 1100,
    h: 1651,
    widths: [480, 800, 1100],
    alt: "Garrafas e jarra de vidro desenhadas pela luz de contorno em fundo preto",
    autor: "Valentin Ivantsov",
    fonte:
      "https://www.pexels.com/photo/elegant-glass-bottles-and-pitcher-in-dramatic-lighting-34631002/",
  },
  comida: {
    w: 1600,
    h: 900,
    widths: [480, 800, 1200, 1600],
    alt: "Prato preto com porções amarelas e ervas sobre pedra escura",
    autor: "Change C.C",
    fonte: "https://www.pexels.com/photo/fish-served-with-lemons-in-a-restaurant-24186303/",
  },
  joias: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Anéis dourados refletidos em uma superfície escura",
    autor: "Doriane__ photographe",
    fonte:
      "https://www.pexels.com/photo/elegant-gold-rings-with-gemstones-on-reflective-surface-38404053/",
  },
  motos: {
    w: 1600,
    h: 1064,
    widths: [480, 800, 1200, 1600],
    alt: "Farol cromado de moto em ambiente escuro",
    autor: "Brett Sayles",
    fonte: "https://www.pexels.com/photo/close-up-photo-of-motorcycle-headlight-2865410/",
  },
  envio: {
    w: 1600,
    h: 1068,
    widths: [480, 800, 1200, 1600],
    alt: "Mãos acomodam um produto embrulhado em papel dentro de uma caixa de papelão",
    autor: "Ron Lach",
    fonte: "https://www.pexels.com/photo/person-packing-using-brown-paper-9594501/",
  },
  visita: {
    w: 1600,
    h: 1185,
    widths: [480, 800, 1200, 1600],
    alt: "Pessoa com uma câmera ao lado de uma bolsa e de uma arara de roupas",
    autor: "kaboompics",
    fonte: "https://www.pexels.com/photo/a-woman-in-white-long-sleeve-shirt-5717973/",
  },
  estudio: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Pessoa de costas fotografa cerâmicas em um estúdio com fundo infinito",
    autor: "MART PRODUCTION",
    fonte:
      "https://www.pexels.com/photo/a-woman-taking-photos-of-the-silverware-on-the-wooden-table-7679878/",
  },
  centro: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Edifício Altino Arantes visto entre prédios no Centro de São Paulo",
    autor: "Dayane Nascimento",
    fonte: "https://www.pexels.com/photo/iconic-edificio-altino-arantes-in-sao-paulo-38059901/",
  },
  "zona-leste": {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Parede de tijolos com janela de ferro na Mooca, em São Paulo",
    autor: "Paulinho Nonato",
    fonte: "https://www.pexels.com/photo/square-black-window-on-concrete-wall-764908/",
  },
  "zona-oeste": {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Beco com murais de grafite em São Paulo",
    autor: "Marcelo Lemes",
    fonte: "https://www.pexels.com/photo/vibrant-street-art-in-sao-paulo-alleyway-30951845/",
  },
  "zona-sul": {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Ponte Estaiada sobre o rio Pinheiros, em São Paulo",
    autor: "Bruno Thethe",
    fonte: "https://www.pexels.com/photo/a-side-view-of-a-bridge-9326542/",
  },
  "zona-norte": {
    w: 1600,
    h: 1200,
    widths: [480, 800, 1200, 1600],
    alt: "Rio entre as pistas de uma via expressa em São Paulo, visto do alto",
    autor: "Leandro Barreto",
    fonte: "https://www.pexels.com/photo/canal-in-sao-paulo-16285965/",
  },
  cidade: {
    w: 1920,
    h: 1280,
    widths: [480, 800, 1200, 1920],
    alt: "Prédios iluminados à noite em São Paulo",
    autor: "Kaique Rocha",
    fonte: "https://www.pexels.com/photo/night-cityscape-434202/",
  },
  canecas: {
    w: 1400,
    h: 933,
    widths: [480, 800, 1200, 1400],
    alt: "Duas canecas brancas em fundo cinza-claro",
    autor: "KATRIN BOLOVTSOVA",
    fonte: "https://www.pexels.com/photo/plain-white-mugs-on-a-white-surface-6312177/",
  },
  caixa: {
    w: 1400,
    h: 933,
    widths: [480, 800, 1200, 1400],
    alt: "Mãos protegem um produto com papel dentro de uma caixa branca",
    autor: "kaboompics",
    fonte: "https://www.pexels.com/photo/anonymous-man-preparing-package-for-shipment-4464482/",
  },
  cenario: {
    w: 1400,
    h: 1120,
    widths: [480, 800, 1200, 1400],
    alt: "Dois frascos em um cenário azul e lilás com pedra e folhas secas",
    autor: "Daria Liudnaya",
    fonte: "https://www.pexels.com/photo/blank-perfume-bottles-8166611/",
  },
  bancada: {
    w: 1600,
    h: 1067,
    widths: [480, 800, 1200, 1600],
    alt: "Produto em bancada preta cercado de luzes, luvas e câmera",
    autor: "祝 鹤槐",
    fonte: "https://www.pexels.com/photo/black-dslr-camera-on-top-of-brown-wooden-table-716273/",
  },
  cartela: {
    w: 900,
    h: 1600,
    widths: [480, 800, 900],
    alt: "Mãos seguram uma cartela de cores usada para conferir a cor",
    autor: "Artem Podrez",
    fonte: "https://www.pexels.com/photo/hands-holding-an-eyeshadow-palette-6786792/",
  },
} satisfies Record<string, Def>;

export type IlustraId = keyof typeof defs;

const url = (id: string, w: number) => files[`../assets/ilustra/${id}-${w}.webp`] ?? "";

export function ilustra(id: IlustraId) {
  const d: Def = defs[id];
  return {
    ...d,
    src: url(id, d.widths[Math.min(1, d.widths.length - 1)]!),
    srcSet: d.widths.map((w) => `${url(id, w)} ${w}w`).join(", "),
  };
}

export const creditos = Object.values(defs).map(({ alt, autor, fonte }) => ({ alt, autor, fonte }));
