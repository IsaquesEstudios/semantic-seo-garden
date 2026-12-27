import type { IlustraId } from "./ilustracoes";

export interface Guia {
  slug: string;
  titulo: string;
  /** Imagem ilustrativa da abertura. Nos guias com capa própria, fica de fora. */
  imagem?: IlustraId;
  /** Capa própria: arquivo em public/guias, 1344 x 756. */
  capa?: { src: string; alt: string };
  metaTitle: string;
  metaDescription: string;
  resposta: string;
  data: string;
  atualizado?: string;
  /** Nos textos, [texto](endereço) vira link. A primeira linha da tabela é o cabeçalho. */
  secoes: { t: string; p?: string[]; lista?: string[]; passos?: string[]; tabela?: string[][] }[];
  fonte?: { nome: string; url: string };
  link: { texto: string; href: string };
}

export const guias: Guia[] = [
  {
    slug: "tamanho-de-foto-para-mercado-livre",
    imagem: "canecas",
    titulo: "Tamanho de foto para o Mercado Livre: medidas e cuidados",
    metaTitle: "Tamanho de Foto para Mercado Livre: Medidas Certas",
    metaDescription:
      "Use 1200 x 1200 pixels nas fotos do Mercado Livre. Veja o tamanho mínimo, o máximo, o limite de arquivo e como preparar a imagem de capa do anúncio.",
    resposta:
      "O tamanho recomendado para fotos no Mercado Livre é 1200 x 1200 pixels. O mínimo é 500 x 500, e cada arquivo pode ter até 10 MB. Imagens maiores que o padrão são redimensionadas pela plataforma.",
    data: "2026-12-19",
    secoes: [
      {
        t: "Medidas em resumo",
        lista: [
          "Recomendado: 1200 x 1200 pixels",
          "Mínimo: 500 x 500 pixels",
          "Máximo mantido: 1920 x 1920 pixels",
          "Arquivo: até 10 MB",
        ],
      },
      {
        t: "Por que usar mais que o mínimo",
        p: [
          "Com uma imagem maior, o comprador consegue ampliar a foto e ver textura, costura e acabamento. No tamanho mínimo esse detalhe se perde.",
        ],
      },
      {
        t: "A foto de capa",
        p: [
          "A primeira imagem deve mostrar o produto inteiro, centralizado e sem distrações. O fundo branco é o padrão mais usado. As exigências mudam conforme a categoria, então confira as regras do seu anúncio no painel de vendedor.",
        ],
      },
      {
        t: "O que mostrar nas outras fotos",
        lista: [
          "Verso e laterais",
          "Detalhe do material",
          "Interior ou funcionamento",
          "Tamanho em comparação com algo conhecido",
          "Tudo o que vem na embalagem",
        ],
      },
      {
        t: "Erros comuns",
        lista: [
          "Ampliar uma foto pequena, o que deixa a imagem borrada",
          "Cortar parte do produto na capa",
          "Usar a mesma foto para cores diferentes",
          "Fundo acinzentado no lugar do branco",
        ],
      },
    ],
    fonte: {
      nome: "Documentação do Mercado Livre sobre imagens",
      url: "https://developers.mercadolivre.com.br/pt-br/trabalhar-com-imagens",
    },
    link: {
      texto: "Conheça a fotografia para e-commerce",
      href: "/servicos/fotografo-de-produtos-para-site",
    },
  },
  {
    slug: "como-enviar-produtos-para-fotografar",
    imagem: "caixa",
    titulo: "Como embalar e enviar produtos para fotografar",
    metaTitle: "Como Enviar Produtos para Fotografar: Passo a Passo",
    metaDescription:
      "Aprenda a separar, embalar e identificar seus produtos antes de enviar para a sessão de fotos. Lista de conferência e cuidados por tipo de produto.",
    resposta:
      "Escolha as unidades em melhor estado, proteja cada peça separadamente, coloque uma lista do conteúdo dentro da caixa e só envie depois de combinar o endereço e a data de recebimento.",
    data: "2026-12-19",
    secoes: [
      {
        t: "1. Escolha as melhores unidades",
        p: [
          "A câmera mostra riscos, rótulos tortos e fios soltos que passam despercebidos a olho nu. Se puder, mande uma unidade reserva de cada item.",
        ],
      },
      {
        t: "2. Proteja cada peça",
        p: [
          "Se o envio for pelos Correios, consulte também o [guia técnico de embalagens dos Correios](https://www.correios.com.br/enviar/encomendas/arquivo/nacional/guia-tecnico-embalagens-rpc_v1-1.pdf), em PDF.",
        ],
        lista: [
          "Bolsas: enchimento de papel por dentro e alça sem dobra",
          "Frascos: tampa vedada e embalagem em pé",
          "Metal e vidro: proteção individual para não riscar",
          "Tecidos: enrolados em vez de dobrados, para não marcar",
        ],
      },
      {
        t: "3. Identifique tudo",
        p: [
          "Coloque na caixa uma lista com nome, código, cor e quantidade. Se os arquivos precisarem sair com o código do produto, envie a mesma lista por mensagem.",
        ],
      },
      {
        t: "4. Fotografe antes de fechar",
        p: [
          "Uma foto de celular do conteúdo e da caixa fechada ajuda na conferência e em qualquer conversa com a transportadora.",
        ],
      },
      {
        t: "5. Avise o envio",
        p: [
          "Mande o código de rastreio. Para itens caros, avalie o seguro da transportadora ou peça atendimento no seu endereço.",
        ],
      },
    ],
    link: { texto: "Veja como funciona o envio", href: "/como-funciona/envie-seu-produto" },
  },
  {
    slug: "fundo-branco-ou-foto-ambientada",
    imagem: "cenario",
    titulo: "Fundo branco ou foto ambientada: qual escolher?",
    metaTitle: "Fundo Branco ou Foto Ambientada: Qual Escolher?",
    metaDescription:
      "Fundo branco mostra o produto com clareza; foto ambientada mostra uso e estilo. Veja quando usar cada uma em loja virtual, marketplace e redes sociais.",
    resposta:
      "Use fundo branco para a imagem principal de lojas e marketplaces, porque facilita comparar produtos. Use foto ambientada em redes sociais, anúncios e banners, porque mostra tamanho, uso e estilo. A maioria das marcas precisa das duas.",
    data: "2026-12-19",
    secoes: [
      {
        t: "Quando usar fundo branco",
        p: [
          "Cada marketplace tem suas regras para a capa do anúncio. No Mercado Livre, consulte as [orientações de fotos da Central de Vendedores](https://vendedores.mercadolivre.com.br/nota/fotos-de-qualidade-o-segredo-para-se-destacar-e-vender-mais).",
        ],
        lista: [
          "Capa de anúncio em marketplace",
          "Página de categoria da loja virtual",
          "Catálogo com muitos itens",
          "Variações de cor do mesmo produto",
        ],
      },
      {
        t: "Quando usar foto ambientada",
        lista: [
          "Publicações e anúncios em redes sociais",
          "Banner e página inicial",
          "Lançamento de coleção",
          "Produtos cujo tamanho é difícil de imaginar",
        ],
      },
      {
        t: "O que muda no custo",
        tabela: [
          ["O que muda", "Fundo branco", "Foto ambientada"],
          [
            "Preparação",
            "Segue um padrão que se repete",
            "Exige cenário, objetos e testes de composição",
          ],
          ["Ritmo da sessão", "Rende mais fotos por sessão", "Cada imagem leva mais tempo"],
        ],
      },
      {
        t: "Um bom ponto de partida",
        p: [
          "Faça o catálogo inteiro em fundo branco e escolha os produtos mais importantes para ambientar. Assim a loja fica completa e o investimento maior vai para o que mais vende.",
        ],
      },
    ],
    link: { texto: "Compare os tipos de fotografia", href: "/servicos" },
  },
];

export const getGuia = (slug: string) => guias.find((g) => g.slug === slug);
