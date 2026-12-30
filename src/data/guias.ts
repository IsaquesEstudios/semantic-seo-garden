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
  /** Guias que chegam prontos do painel de postagens, já em HTML conferido. Substituem resposta e secoes. */
  pronto?: { abertura: string; secoes: { id: string; titulo: string; html: string }[] };
}

/** Um arquivo em src/data/postagens. O painel grava, e o guia entra sozinho na lista e no mapa do site. */
interface Postagem {
  slug: string;
  titulo: string;
  descricao: string;
  data: string;
  capa: { src: string; alt: string };
  abertura: string;
  secoes: { id: string; titulo: string; html: string }[];
}

const postagens: Guia[] = Object.values(
  import.meta.glob<Postagem>("./postagens/*.json", { eager: true, import: "default" }),
)
  .sort((a, b) => b.data.localeCompare(a.data) || a.slug.localeCompare(b.slug))
  .map((p) => ({
    slug: p.slug,
    titulo: p.titulo,
    capa: p.capa,
    metaTitle: p.titulo,
    metaDescription: p.descricao,
    resposta: p.descricao,
    data: p.data,
    secoes: [],
    link: { texto: "Compare os tipos de fotografia", href: "/servicos" },
    pronto: { abertura: p.abertura, secoes: p.secoes },
  }));

export const guias: Guia[] = [
  ...postagens,
  {
    slug: "briefing-para-fotografia-de-produtos",
    titulo: "Briefing para fotografia de produtos: modelo pronto para preencher",
    capa: {
      src: "/guias/briefing-para-fotografia-de-produtos.jpg",
      alt: "Imagem ilustrativa: prancheta com quadros desenhados a lápis sobre uma mesa clara, ao lado de um frasco âmbar, uma bolsa bege e amostras de cor.",
    },
    metaTitle: "Briefing para Fotografia de Produtos: Modelo Pronto",
    metaDescription:
      "Copie o modelo de briefing para fotografia de produtos, veja um exemplo preenchido e aprenda a montar a lista de fotos antes de pedir o orçamento.",
    resposta:
      "O briefing para fotografia de produtos é um resumo do que será fotografado e de como as fotos serão usadas. Ele precisa informar os produtos, a quantidade de fotos de cada um, o fundo, os canais de venda, a data e quem aprova. Copie o modelo abaixo e troque o que está entre colchetes.",
    data: "2026-12-29",
    secoes: [
      {
        t: "Modelo de briefing para copiar",
        p: [
          "Cole em uma mensagem ou documento. Se não souber responder a um item, escreva “não sei”. Isso também ajuda, porque mostra o que falta decidir.",
        ],
        lista: [
          "Empresa e contato: [nome, telefone e e-mail]",
          "O que vendemos: [produto e para quem]",
          "Produtos da sessão: [quantidade de itens, cores e tamanhos]",
          "Material: [tecido, vidro, metal, plástico brilhante, comida]",
          "Fotos por produto: [quantidade e ângulos]",
          "Fundo: [branco, ambientado ou os dois]",
          "Onde as fotos vão aparecer: [loja virtual, marketplace, catálogo, redes sociais, anúncio]",
          "Medidas e formato: [o que cada canal pede]",
          "Referências: [links ou imagens, com o que você gosta em cada uma]",
          "O que evitar: [cores, objetos ou estilos que não combinam com a marca]",
          "Detalhes que precisam aparecer: [fecho, textura, rótulo, interior]",
          "Local da sessão: [envio dos produtos, no nosso endereço ou em estúdio alugado]",
          "Data em que precisamos das fotos: [dia e motivo, como um lançamento]",
          "Quem aprova: [uma pessoa, com nome e contato]",
          "Uso das imagens: [canais, período e região]",
        ],
      },
      {
        t: "Exemplo preenchido",
        p: [
          "Este exemplo é inventado, só para mostrar o nível de detalhe. É uma marca de cosméticos com 12 frascos para fotografar.",
        ],
        tabela: [
          ["Item", "Resposta vaga", "Resposta que ajuda"],
          ["Produtos", "Nossa linha de cosméticos", "12 frascos de vidro âmbar, todos com 60 ml"],
          [
            "Fotos",
            "Algumas de cada",
            "3 por frasco: frente, verso com rótulo legível e detalhe do conta-gotas",
          ],
          [
            "Fundo",
            "Algo bonito",
            "Branco nas 36 fotos e mais 2 fotos da linha em um banheiro claro",
          ],
          ["Uso", "Internet", "Loja virtual, Mercado Livre e Instagram"],
          ["Evitar", "Nada muito carregado", "Flores, dourado e fundo escuro"],
          ["Aprovação", "A equipe", "Uma pessoa do marketing, por mensagem"],
        ],
      },
      {
        t: "Como montar a lista de fotos",
        p: [
          "A lista de fotos é a parte do briefing que mais evita retrabalho. Cada linha é uma imagem que você vai receber. Faça em uma planilha, com o código do produto na primeira coluna.",
        ],
        tabela: [
          ["Código", "Foto", "O que precisa aparecer", "Onde será usada"],
          ["FR-01", "Frente", "Frasco inteiro, rótulo reto", "Capa do anúncio"],
          ["FR-01", "Verso", "Modo de uso legível", "Página do produto"],
          ["FR-01", "Detalhe", "Ponta do conta-gotas", "Página do produto"],
          ["Linha", "Ambientada", "Os 12 frascos juntos", "Instagram e banner"],
        ],
      },
      {
        t: "Faça a conta antes de pedir o orçamento",
        p: [
          "Multiplique os produtos pelas fotos de cada um e some as imagens extras. No exemplo, são 12 frascos vezes 3 fotos, mais 2 ambientadas: 38 imagens.",
          "Conte cada cor como um item, se todas precisarem de foto própria. Uma camiseta em 5 cores, com 2 fotos por cor, já são 10 imagens. Quantidade, material e fundo estão entre os [fatores que mudam o preço das fotos](/precos).",
        ],
      },
      {
        t: "Confira as medidas de cada canal",
        p: [
          "Diga o nome do canal, e não só “para a internet”. Cada um tem suas regras. O Mercado Livre, por exemplo, recomenda imagens de 1200 x 1200 pixels na [documentação sobre imagens](https://developers.mercadolivre.com.br/pt-br/trabalhar-com-imagens).",
          "Se a mesma foto vai para um banner largo e para um anúncio quadrado, avise antes. O fotógrafo precisa deixar espaço em volta do produto para os dois cortes.",
        ],
      },
      {
        t: "Combine o uso das imagens por escrito",
        p: [
          "Comprar as fotos e ter todos os direitos sobre elas não é a mesma coisa. A [Lei de Direitos Autorais](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm) diz, no artigo 50, que a cessão desses direitos é feita sempre por escrito. O documento deve indicar o objeto e as condições de tempo, lugar e preço.",
          "No briefing, basta contar onde e por quanto tempo você pretende usar as imagens. O que ficar combinado entra depois na proposta ou no contrato.",
        ],
      },
      {
        t: "Da lista ao pedido de orçamento",
        passos: [
          "Separe os produtos e tire uma foto de celular de cada um.",
          "Preencha o modelo e a lista de fotos.",
          "Marque o que é obrigatório e o que pode ficar para outra sessão.",
          "Peça para quem vai aprovar ler tudo antes do envio.",
          "Mande o briefing, a lista e as fotos de celular na mesma mensagem.",
          "Com o trabalho combinado, veja [como embalar e enviar os produtos](/guias/como-enviar-produtos-para-fotografar), se a sessão for à distância.",
        ],
      },
      {
        t: "O que costuma dar errado",
        lista: [
          "Mandar referências sem explicar o que agradou: a luz, o fundo ou o ângulo",
          "Ter várias pessoas aprovando, cada uma com um pedido diferente",
          "Lembrar de um ângulo só depois que o produto já foi devolvido",
          "Deixar o fundo em aberto. Na dúvida, compare [fundo branco e foto ambientada](/guias/fundo-branco-ou-foto-ambientada)",
        ],
      },
    ],
    link: {
      texto: "Conheça a fotografia para e-commerce",
      href: "/servicos/fotografo-de-produtos-para-site",
    },
  },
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
