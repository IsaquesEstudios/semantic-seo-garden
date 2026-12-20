import type { Faq } from "./services";
import type { ModalidadeSlug } from "./modalidades";

export interface Area {
  slug: "centro" | "zona-leste" | "zona-oeste" | "zona-sul" | "zona-norte";
  nome: string;
  /** Com preposição: "na Zona Leste" */
  em: string;
  metaTitle: string;
  metaDescription: string;
  resumo: string;
  texto: string[];
  bairros: string[];
  polos: { t: string; d: string }[];
  modalidade: ModalidadeSlug;
  logistica: string[];
  servicos: string[];
  faq: Faq[];
}

export const areas: Area[] = [
  {
    slug: "centro",
    nome: "Centro",
    em: "no Centro",
    metaTitle: "Fotógrafo de Produtos no Centro de São Paulo",
    metaDescription:
      "Fotografia de produtos no Centro de São Paulo para moda, aviamentos, eletrônicos e atacado. Bom Retiro, Santa Ifigênia, República, Sé e região.",
    resumo: "Para o atacado, a moda e as lojas especializadas das ruas do Centro.",
    texto: [
      "O Centro vende por rua. Moda no Bom Retiro, eletrônicos na Santa Ifigênia, atacado variado na região da 25 de Março. Cada uma dessas ruas tem um tipo de produto, e cada produto pede um jeito de fotografar.",
      "O que elas têm em comum é o ritmo: muito item, giro rápido e pouco espaço livre na loja. Por isso, aqui a organização da sessão conta tanto quanto a foto.",
    ],
    bairros: [
      "Bom Retiro",
      "Santa Ifigênia",
      "República",
      "Sé",
      "Santa Cecília",
      "Consolação",
      "Bela Vista",
      "Liberdade",
      "Cambuci",
    ],
    polos: [
      {
        t: "Moda e aviamentos no Bom Retiro",
        d: "Coleções com muitas cores e reposição constante pedem uma posição padrão por tipo de peça. Assim a foto nova combina com a que já está no site.",
      },
      {
        t: "Eletrônicos na Santa Ifigênia",
        d: "Telas, cabos e caixas pretas brilhantes refletem tudo. Mostramos conexões e acabamento, que é o que o comprador confere antes de pedir.",
      },
      {
        t: "Atacado na região da 25 de Março",
        d: "Em kits e sortidos, a foto precisa deixar claro o que vai na embalagem e qual é o tamanho de cada item.",
      },
      {
        t: "Motos e peças na General Osório",
        d: "Peças e acessórios podem ser fotografados em lote. Motos são feitas na própria loja, com o espaço avaliado antes.",
      },
    ],
    modalidade: "envie-seu-produto",
    logistica: [
      "Com loja movimentada e espaço apertado, separar uma caixa de produtos e enviar costuma atrapalhar menos do que montar luz no salão.",
      "Se preferir a visita, o começo da manhã tende a ser o melhor horário. Em ruas com restrição de parada, informe onde é possível descarregar o equipamento.",
    ],
    servicos: [
      "fotografia-de-texteis-e-aviamentos",
      "fotografo-de-produtos-para-site",
      "fotografo-de-motos",
    ],
    faq: [
      {
        q: "Minha loja no Centro é pequena. Dá para fotografar lá?",
        a: "Depende do produto. Para itens de mesa, um canto livre pode bastar. Se não houver espaço, você envia as peças ou reservamos um estúdio.",
      },
      {
        q: "Consigo fotografar uma coleção inteira de moda?",
        a: "Sim. Separe as peças por tipo e cor e mande a lista antes. Com a sequência pronta, a sessão rende mais.",
      },
      {
        q: "Fotografam roupas?",
        a: "Fotografamos peças como produto, estendidas ou montadas. Para fotos com modelo, conte o que precisa e avaliamos a produção.",
      },
    ],
  },
  {
    slug: "zona-leste",
    nome: "Zona Leste",
    em: "na Zona Leste",
    metaTitle: "Fotógrafo de Produtos na Zona Leste de São Paulo",
    metaDescription:
      "Fotografia de produtos na Zona Leste de São Paulo: Tatuapé, Mooca, Brás, Penha, Itaquera e região. Para confecções, indústrias e lojas virtuais.",
    resumo: "Para confecções, pequenas indústrias e marcas que vendem pela internet.",
    texto: [
      "A Zona Leste produz. Entre as confecções do Brás, as fábricas e oficinas da Mooca e os negócios de bairro que vão do Tatuapé a Itaquera, boa parte dos produtos é feita, estocada e despachada na própria região.",
      "Para quem fabrica, a foto precisa servir a dois públicos: o lojista que compra em quantidade e o consumidor que compra uma unidade pela internet. Planejamos as imagens para atender os dois.",
    ],
    bairros: [
      "Tatuapé",
      "Mooca",
      "Brás",
      "Belém",
      "Penha",
      "Vila Formosa",
      "Vila Prudente",
      "Itaquera",
      "São Mateus",
      "São Miguel Paulista",
    ],
    polos: [
      {
        t: "Confecção no Brás",
        d: "Grade de cores e tamanhos, com reposição rápida. Uma referência de luz e posição permite fotografar o próximo lote com o mesmo resultado.",
      },
      {
        t: "Indústria e oficinas na Mooca e Vila Prudente",
        d: "Peças técnicas pedem foco no encaixe, no material e na medida, não em cenário.",
      },
      {
        t: "Marcas próprias no Tatuapé e Anália Franco",
        d: "Cosméticos, acessórios e presentes combinam fundo branco para a loja e foto ambientada para a rede social.",
      },
      {
        t: "Loja virtual de bairro",
        d: "Quem vende de casa na Penha ou em Itaquera pode começar com poucos produtos e ampliar o catálogo mantendo o padrão.",
      },
    ],
    modalidade: "no-seu-local",
    logistica: [
      "Quando o estoque fica no mesmo endereço da produção, vale montar a estrutura ali. Os itens saem da prateleira, são fotografados e voltam, sem frete.",
      "Para quem tem poucos produtos, o envio continua sendo mais econômico. Comparamos as duas opções no orçamento.",
    ],
    servicos: [
      "fotografo-de-produtos-para-site",
      "fotografia-de-texteis-e-aviamentos",
      "fotografia-de-bolsas-e-acessorios",
    ],
    faq: [
      {
        q: "Atendem no extremo leste?",
        a: "Sim. Informe o bairro no contato, porque a distância influencia o deslocamento e o horário de chegada.",
      },
      {
        q: "Vocês fotografam dentro da fábrica?",
        a: "Sim, desde que haja uma área livre e segura para montar a luz, longe de pó e de circulação de máquinas.",
      },
      {
        q: "Tenho só dez produtos. Vale a pena a visita?",
        a: "Se forem itens pequenos, o envio costuma compensar mais. Se forem grandes ou frágeis, a visita faz sentido mesmo com poucas peças.",
      },
    ],
  },
  {
    slug: "zona-oeste",
    nome: "Zona Oeste",
    em: "na Zona Oeste",
    metaTitle: "Fotógrafo de Produtos na Zona Oeste de São Paulo",
    metaDescription:
      "Fotografia de produtos na Zona Oeste de São Paulo: Pinheiros, Vila Madalena, Itaim Bibi, Lapa, Perdizes e Butantã. Para marcas, ateliês e restaurantes.",
    resumo: "Para marcas autorais, ateliês, design e gastronomia.",
    texto: [
      "De Pinheiros à Lapa, a Zona Oeste concentra marcas pequenas com identidade forte: ateliês, lojas de design, cosméticos artesanais, cafés e restaurantes. São negócios em que a imagem precisa parecer com a marca, não com um catálogo genérico.",
      "Aqui o fundo branco resolve a loja virtual, mas raramente conta a história inteira. O mais comum é combinar dois conjuntos: fotos limpas para vender e fotos com cor e cenário para apresentar a marca.",
    ],
    bairros: [
      "Pinheiros",
      "Vila Madalena",
      "Itaim Bibi",
      "Jardins",
      "Perdizes",
      "Pompeia",
      "Lapa",
      "Vila Leopoldina",
      "Butantã",
    ],
    polos: [
      {
        t: "Ateliês e marcas autorais em Pinheiros e na Vila Madalena",
        d: "Peças feitas à mão têm variações. A foto deve mostrar textura e acabamento sem esconder que cada unidade é única.",
      },
      {
        t: "Móveis e decoração na Teodoro Sampaio e na Gabriel Monteiro da Silva",
        d: "Itens grandes são fotografados no showroom, com cuidado para o ambiente não competir com a peça.",
      },
      {
        t: "Joias e acessórios no Itaim Bibi e nos Jardins",
        d: "Para peças de valor, a sessão acontece no endereço da marca, com a equipe da loja presente.",
      },
      {
        t: "Restaurantes e cafés",
        d: "Cardápio novo, prato do mês e delivery pedem sessões curtas, feitas fora do horário de pico.",
      },
    ],
    modalidade: "acompanhe-no-estudio",
    logistica: [
      "Marcas com direção de arte própria costumam querer participar. Nesse caso buscamos um estúdio de locação na região, conforme a disponibilidade, e você acompanha a sessão.",
      "Para lojas e restaurantes, vamos ao endereço. Vale informar regras do prédio ou do condomínio para a entrada de equipamento.",
    ],
    servicos: ["fotografo-de-produtos", "fotografia-de-bolsas-e-acessorios", "fotografo-de-comida"],
    faq: [
      {
        q: "Vocês atendem em Pinheiros e na Vila Madalena?",
        a: "Sim. Também atendemos Itaim Bibi, Jardins, Perdizes, Pompeia, Lapa, Vila Leopoldina, Butantã e bairros próximos.",
      },
      {
        q: "Dá para fotografar móveis no showroom?",
        a: "Sim. Pedimos fotos do espaço antes da visita para planejar a luz e o que precisa ser deslocado.",
      },
      {
        q: "Posso levar minha equipe para a sessão?",
        a: "Pode. Em estúdio alugado, diga quantas pessoas vão, para escolhermos um espaço confortável.",
      },
    ],
  },
  {
    slug: "zona-sul",
    nome: "Zona Sul",
    em: "na Zona Sul",
    metaTitle: "Fotógrafo de Produtos na Zona Sul de São Paulo",
    metaDescription:
      "Fotografia de produtos na Zona Sul de São Paulo: Moema, Vila Mariana, Brooklin, Santo Amaro, Campo Limpo e região. Para lojas, beleza e gastronomia.",
    resumo: "Para beleza, saúde, gastronomia e comércio de bairro.",
    texto: [
      "A Zona Sul é a maior e a mais variada da cidade. Tem escritórios no Brooklin, restaurantes em Moema, comércio popular em Santo Amaro e milhares de pequenos negócios em bairros como Campo Limpo e Capão Redondo.",
      "Com realidades tão diferentes, não existe um pacote único. Uma marca de cosméticos em Moema e uma loja virtual que funciona na garagem de casa precisam de quantidades, prazos e orçamentos próprios.",
    ],
    bairros: [
      "Moema",
      "Vila Mariana",
      "Saúde",
      "Brooklin",
      "Campo Belo",
      "Jabaquara",
      "Santo Amaro",
      "Morumbi",
      "Campo Limpo",
      "Capão Redondo",
      "Interlagos",
    ],
    polos: [
      {
        t: "Beleza e bem-estar em Moema e na Vila Mariana",
        d: "Frascos, potes e rótulos precisam de luz sem reflexo sobre o texto e de cor fiel à embalagem.",
      },
      {
        t: "Empresas no Brooklin e na região da Berrini",
        d: "Brindes, equipamentos e linhas corporativas são fotografados no escritório, com horário marcado e pouca interferência.",
      },
      {
        t: "Comércio em Santo Amaro",
        d: "Lojas com muitos itens ganham com a padronização: mesma posição e mesma luz por categoria.",
      },
      {
        t: "Quem vende de casa",
        d: "Em Campo Limpo, Capão Redondo ou Interlagos, você pode enviar as peças ou nos receber em uma sala com espaço livre.",
      },
    ],
    modalidade: "envie-seu-produto",
    logistica: [
      "As distâncias dentro da Zona Sul são grandes. Para poucos itens pequenos, o envio evita o custo de deslocamento.",
      "Para cardápio, equipamento ou estoque grande, a visita é melhor. Concentrar tudo em um único dia faz o deslocamento render mais.",
    ],
    servicos: [
      "fotografia-de-embalagens-e-suplementos",
      "fotografo-de-comida",
      "fotografo-de-produtos-para-site",
    ],
    faq: [
      {
        q: "Atendem Campo Limpo, Capão Redondo e Interlagos?",
        a: "Sim. Atendemos toda a Zona Sul, incluindo os bairros mais afastados.",
      },
      {
        q: "Fotografam cosméticos e suplementos?",
        a: "Sim. Veja um exemplo real na página de embalagens e suplementos.",
      },
      {
        q: "Posso receber vocês em casa?",
        a: "Pode. Precisamos de uma área livre, um ponto de energia e alguém para acompanhar.",
      },
    ],
  },
  {
    slug: "zona-norte",
    nome: "Zona Norte",
    em: "na Zona Norte",
    metaTitle: "Fotógrafo de Produtos na Zona Norte de São Paulo",
    metaDescription:
      "Fotografia de produtos na Zona Norte de São Paulo: Santana, Tucuruvi, Casa Verde, Vila Maria, Freguesia do Ó e região. Para distribuidoras, feiras e lojas.",
    resumo: "Para distribuidoras, expositores de feiras e lojas de bairro.",
    texto: [
      "A Zona Norte está ligada à circulação de mercadorias. Fica junto à Marginal Tietê, reúne transportadoras e distribuidoras na região da Vila Maria e recebe feiras de negócios no Expo Center Norte e no Anhembi.",
      "Isso cria dois pedidos frequentes: catálogos grandes, com muitos itens parecidos, e fotos com data marcada, porque o material precisa ficar pronto antes de uma feira.",
    ],
    bairros: [
      "Santana",
      "Tucuruvi",
      "Casa Verde",
      "Vila Guilherme",
      "Vila Maria",
      "Mandaqui",
      "Freguesia do Ó",
      "Pirituba",
      "Jaçanã",
    ],
    polos: [
      {
        t: "Distribuidoras na Vila Maria e na Vila Guilherme",
        d: "Itens parecidos exigem identificação. Trabalhamos com lista e código, para cada arquivo corresponder ao produto certo.",
      },
      {
        t: "Expositores de feiras",
        d: "Fotografamos antes do evento para catálogo, painel e site. Informe a data da feira no primeiro contato.",
      },
      {
        t: "Lojas em Santana e no Tucuruvi",
        d: "Para quem vende no balcão e pela internet, a mesma sessão atende a loja virtual, o WhatsApp e o perfil no Google.",
      },
      {
        t: "Alimentos e confeitaria",
        d: "Doces, pães e congelados são fotografados no local, com a produção do dia.",
      },
    ],
    modalidade: "no-seu-local",
    logistica: [
      "Em galpões e distribuidoras, montamos um ponto fixo de foto perto do estoque. Sua equipe abastece a mesa e a sequência não para.",
      "Para prazo de feira, reserve tempo também para a aprovação e para a gráfica, e não só para a sessão.",
    ],
    servicos: ["fotografo-de-produtos-para-site", "fotografo-still", "fotografo-de-comida"],
    faq: [
      {
        q: "Vocês fotografam em galpão?",
        a: "Sim. Precisamos de uma área protegida de poeira e de circulação, com ponto de energia.",
      },
      {
        q: "Tenho uma feira chegando. Dá tempo?",
        a: "Depende da quantidade e da agenda. Envie a data e a lista de produtos e respondemos se o prazo é viável.",
      },
      {
        q: "Conseguem nomear os arquivos com o código do produto?",
        a: "Sim. Envie a planilha com os códigos antes da sessão e combinamos o padrão de nomes.",
      },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);

/** URLs antigas de bairro, incorporadas às páginas de zona. */
export const redirecionamentos: Record<string, string> = {
  pinheiros: "zona-oeste",
  "vila-madalena": "zona-oeste",
  "itaim-bibi": "zona-oeste",
  moema: "zona-sul",
};
