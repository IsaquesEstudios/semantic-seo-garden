import type { FotoId } from "./fotos";
import type { IlustraId } from "./ilustracoes";
import type { ModalidadeSlug } from "./modalidades";
import type { Faq } from "./services";

type Item = { t: string; d: string };

/**
 * Blocos das páginas de região. Cada página escolhe os seus, na ordem que fizer sentido para o
 * que se vende ali. Não repita a mesma sequência nem os mesmos títulos entre regiões.
 */
export type Bloco =
  | { tipo: "texto"; titulo: string; texto: string[]; lista?: string[]; imagem?: IlustraId }
  /** Foto real do portfólio. Não dizer que foi feita na região sem confirmação. */
  | { tipo: "trabalho"; titulo: string; texto: string[]; fotos: FotoId[] }
  | { tipo: "tabela"; titulo: string; intro: string; colunas: string[]; linhas: string[][] }
  | { tipo: "cartoes"; titulo: string; intro?: string; itens: Item[] }
  | { tipo: "passos"; titulo: string; intro: string; itens: Item[]; imagem: IlustraId }
  | { tipo: "comparacao"; titulo: string; intro: string; lados: { t: string; itens: string[] }[] }
  | { tipo: "atendimento"; titulo: string; texto: string[]; modalidade: ModalidadeSlug }
  | { tipo: "bairros"; titulo: string; intro?: string }
  | { tipo: "servicos"; titulo: string; itens: { slug: string; motivo: string }[] }
  | { tipo: "perguntas"; titulo: string; itens: Faq[] };

interface Dados {
  slug: "centro" | "zona-leste" | "zona-oeste" | "zona-sul" | "zona-norte";
  nome: string;
  /** Com preposição: "na Zona Leste" */
  em: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  resumo: string;
  lide: string;
  cor: "bordo" | "marinho" | "areia";
  /** Bairros agrupados pelo que têm em comum para quem vende. */
  grupos: { t: string; d: string; bairros: string[] }[];
  blocos: Bloco[];
  final: { titulo: string; texto: string };
}

const dados: Dados[] = [
  {
    slug: "centro",
    nome: "Centro",
    em: "no Centro",
    h1: "Fotógrafo de produtos no Centro: moda, eletrônicos e atacado",
    metaTitle: "Fotógrafo de Produtos no Centro de SP | Moda e Atacado",
    metaDescription:
      "Fotos de produtos para lojas do Bom Retiro, Santa Ifigênia, 25 de Março e General Osório. Veja o que cada rua do Centro de São Paulo precisa mostrar.",
    resumo: "Para o atacado, a moda e as lojas especializadas das ruas do Centro.",
    lide: "No Centro de São Paulo, cada rua vende uma coisa. Veja o que a foto precisa mostrar na sua.",
    cor: "bordo",
    grupos: [
      {
        t: "Ruas de comércio especializado",
        d: "Muito item por metro quadrado e reposição o ano todo.",
        bairros: ["Bom Retiro", "Santa Ifigênia", "Sé", "República"],
      },
      {
        t: "Comércio de bairro e gastronomia",
        d: "Lojas menores, empórios, cafés e cozinhas.",
        bairros: ["Liberdade", "Bela Vista", "Santa Cecília", "Consolação"],
      },
      {
        t: "Oficinas e depósitos",
        d: "Mais espaço para montar a luz perto do estoque.",
        bairros: ["Cambuci"],
      },
    ],
    blocos: [
      {
        tipo: "tabela",
        titulo: "Rua por rua: o que a foto precisa resolver",
        intro:
          "O comprador do Centro compara rápido e pergunta pouco. Uma boa foto responde antes o que ele perguntaria no balcão.",
        colunas: ["Onde", "O que se vende", "O que não pode faltar na foto"],
        linhas: [
          [
            "Bom Retiro",
            "Roupas, tecidos e aviamentos",
            "A peça inteira na mesma posição do resto da coleção, mais um detalhe do tecido",
          ],
          [
            "Santa Ifigênia",
            "Eletrônicos, cabos e áudio",
            "As conexões e a parte de trás, sem reflexo na tela nem no plástico preto",
          ],
          [
            "Região da 25 de Março",
            "Bijuteria, utilidades, festa e brinquedos",
            "Tudo o que vem no kit e uma referência de tamanho",
          ],
          [
            "Rua São Caetano",
            "Noivas e festa",
            "Renda e bordado legíveis no branco, sem perder o contorno da peça",
          ],
          [
            "Florêncio de Abreu",
            "Ferramentas e máquinas",
            "O encaixe, a medida gravada e os acessórios que acompanham",
          ],
          [
            "General Osório",
            "Motos, peças e capacetes",
            "A peça por dois lados e o acabamento do cromado",
          ],
          [
            "Liberdade",
            "Alimentos, cosméticos e papelaria orientais",
            "O rótulo original nítido e, quando houver, a etiqueta em português",
          ],
        ],
      },
      {
        tipo: "passos",
        titulo: "Como fotografar uma coleção inteira sem perder peça",
        intro:
          "No atacado de moda, o problema raramente é uma foto. São cem peças parecidas, em várias cores, que precisam chegar ao site com o nome certo.",
        imagem: "texteis",
        itens: [
          {
            t: "Agrupe por modelo, não por cor",
            d: "Todas as cores do mesmo modelo são fotografadas em sequência, com a câmera parada. Muda só a peça.",
          },
          {
            t: "Passe e revise antes",
            d: "Vinco, fio solto e etiqueta virada tomam mais tempo no tratamento do que no ferro.",
          },
          {
            t: "Separe uma peça de referência",
            d: "A primeira foto aprovada vira o modelo de corte, altura e cor para todas as outras.",
          },
          {
            t: "Marque o que já foi",
            d: "Cada item riscado da lista volta para a arara separado dos que faltam.",
          },
          {
            t: "Guarde o padrão para a próxima coleção",
            d: "Com a mesma posição e a mesma luz, a novidade entra no site sem destoar do que já está lá.",
          },
        ],
      },
      {
        tipo: "trabalho",
        titulo: "Dois tons, a mesma posição",
        texto: [
          "Fitas tecidas são um bom teste para quem vende aviamento. A trama é fina, o brilho muda com o ângulo e os tons escuros escondem o desenho.",
          "Nestas duas cores, os rolos ocupam o mesmo lugar no quadro. Assim o comprador compara a cor, e não a foto.",
        ],
        fotos: ["fita-tecida-caramelo", "fita-tecida-marrom"],
      },
      {
        tipo: "atendimento",
        titulo: "Loja cheia e sem espaço? Mande uma caixa",
        texto: [
          "Salão apertado, cliente entrando e carrinho de entrega na porta: montar luz no meio disso atrapalha a venda. Para peças que cabem em caixa, separar uma unidade de cada e enviar costuma ser o caminho mais simples.",
          "Se a mercadoria não puder sair, fazemos a visita. O começo da manhã tende a ser mais tranquilo. Em rua de pedestres ou com restrição de parada, avise onde dá para descarregar o equipamento.",
        ],
        modalidade: "envie-seu-produto",
      },
      {
        tipo: "servicos",
        titulo: "O que as lojas do Centro costumam precisar",
        itens: [
          {
            slug: "fotografia-de-texteis-e-aviamentos",
            motivo: "Para tecidos, fitas, rendas e botões vendidos por cartela no Bom Retiro.",
          },
          {
            slug: "fotografo-de-motos",
            motivo: "Para revendas e lojas de peças da General Osório, com a moto na própria loja.",
          },
          {
            slug: "fotografo-de-joias",
            motivo: "Para semijoias, alianças e relógios, peça por peça ou em conjunto.",
          },
        ],
      },
      { tipo: "bairros", titulo: "Onde atendemos no Centro" },
      {
        tipo: "perguntas",
        titulo: "O que lojistas do Centro perguntam",
        itens: [
          {
            q: "Minha loja é pequena. Dá para fotografar lá dentro?",
            a: "Depende do produto. Para itens de mesa, um canto livre pode bastar. Se não houver espaço, você envia as peças ou reservamos um estúdio.",
          },
          {
            q: "Vendo só no atacado. Preciso de foto de cada cor?",
            a: "Se o cliente escolhe a cor no pedido, sim. Se o pacote vai sortido, uma foto com todas as cores juntas pode resolver.",
          },
          {
            q: "Vocês fotografam roupa no corpo?",
            a: "Fotografamos peças como produto, estendidas ou montadas. Para fotos com modelo, conte o que precisa e avaliamos a produção.",
          },
          {
            q: "Posso usar a foto que o importador mandou?",
            a: "Confirme antes se você tem autorização. Além disso, a mesma imagem costuma aparecer em outras lojas, e a sua deixa de se destacar.",
          },
        ],
      },
    ],
    final: {
      titulo: "Sua loja fica em qual rua do Centro?",
      texto:
        "Diga o endereço, o tipo de mercadoria e quantos modelos são. Indicamos se compensa enviar uma caixa ou marcar a visita.",
    },
  },
  {
    slug: "zona-leste",
    nome: "Zona Leste",
    em: "na Zona Leste",
    h1: "Fotógrafo de produtos na Zona Leste para quem fabrica e vende",
    metaTitle: "Fotógrafo de Produtos na Zona Leste de SP | Fábricas",
    metaDescription:
      "Fotografia de produtos na Zona Leste de São Paulo para confecções, fábricas e marcas próprias. Do Brás e da Mooca a Itaquera, com a sessão perto do estoque.",
    resumo: "Para confecções, pequenas indústrias e marcas que vendem pela internet.",
    lide: "Se o produto é feito, estocado e despachado no mesmo lugar, a foto também pode ser feita ali.",
    cor: "areia",
    grupos: [
      {
        t: "Confecção e atacado",
        d: "Grade de tamanhos, muitas cores e coleção nova o tempo todo.",
        bairros: ["Brás", "Belém"],
      },
      {
        t: "Galpões, oficinas e marcas próprias",
        d: "Da peça técnica ao cosmético com rótulo da casa.",
        bairros: ["Mooca", "Vila Prudente", "Tatuapé", "Vila Formosa"],
      },
      {
        t: "Leste adiante",
        d: "Lojas de bairro e quem vende de casa pela internet.",
        bairros: ["Penha", "Itaquera", "São Mateus", "São Miguel Paulista"],
      },
    ],
    blocos: [
      {
        tipo: "comparacao",
        titulo: "Um produto, dois compradores",
        intro:
          "Quem fabrica na Zona Leste costuma vender para o lojista e, pela internet, para o consumidor. Os dois olham a mesma peça procurando coisas diferentes. Planejamos a sessão para atender os dois de uma vez.",
        lados: [
          {
            t: "O lojista quer conferir",
            itens: [
              "A grade completa de cores lado a lado",
              "Costura, encaixe e acabamento de perto",
              "Como a peça vem embalada",
              "O código junto da imagem, para montar o pedido",
            ],
          },
          {
            t: "O consumidor quer imaginar",
            itens: [
              "O produto grande, sozinho e em fundo limpo",
              "O tamanho real, com algo ao lado para comparar",
              "A peça em uso ou no ambiente",
              "Uma imagem de capa que chame atenção na busca",
            ],
          },
        ],
      },
      {
        tipo: "texto",
        titulo: "O próximo lote precisa combinar com este",
        texto: [
          "Fábrica não fotografa uma vez só. Sai cor nova, muda o zíper, entra outro tamanho. Se cada leva for feita de um jeito, em poucos meses a loja virtual parece ter cinco fornecedores.",
          "Por isso a primeira sessão serve também para criar uma ficha do padrão. Ela fica registrada e é repetida quando você chamar de novo.",
        ],
        lista: [
          "Altura da câmera e distância até a peça",
          "Posição da luz e cor do fundo",
          "Margem em volta do produto",
          "Ordem das fotos: frente, costas, detalhe",
        ],
        imagem: "trama",
      },
      {
        tipo: "trabalho",
        titulo: "O mesmo modelo em outra cor",
        texto: [
          "Esta bolsa foi fotografada em vermelho e em rosa. Altura da alça, corte e distância são iguais nas duas imagens.",
          "É esse cuidado que permite incluir uma terceira cor depois, sem refazer as primeiras.",
        ],
        fotos: ["bolsa-vermelha-franjas", "bolsa-rosa-franjas"],
      },
      {
        tipo: "atendimento",
        titulo: "Montamos a luz ao lado do estoque",
        texto: [
          "A peça sai da prateleira, é fotografada e volta. Não há frete, nem caixa para abrir e conferir, e a produção não fica sem mercadoria.",
          "Só precisamos de um canto longe de pó, de empilhadeira e de máquina ligada, com um ponto de energia. Uma pessoa da sua equipe que conheça os modelos acelera muito a sequência.",
        ],
        modalidade: "no-seu-local",
      },
      {
        tipo: "cartoes",
        titulo: "Do Brás a Itaquera, o que muda na sessão",
        itens: [
          {
            t: "Confecções do Brás",
            d: "Trabalhamos por modelo, com a grade inteira separada na arara. Estampas pedem uma foto de perto para mostrar o desenho e o toque do tecido.",
          },
          {
            t: "Madeiras e ferragens na Rua do Gasômetro",
            d: "Puxadores, dobradiças e chapas precisam de medida visível. O tom da madeira é conferido com a amostra na mão.",
          },
          {
            t: "Indústria na Mooca e na Vila Prudente",
            d: "Peça técnica dispensa cenário. O comprador quer ver a rosca, o furo e o encaixe com foco em toda a profundidade.",
          },
          {
            t: "Marcas próprias no Tatuapé e no Anália Franco",
            d: "Cosméticos, presentes e acessórios combinam fundo branco para a loja e foto ambientada para as redes.",
          },
          {
            t: "Quem vende de casa, da Penha a São Miguel",
            d: "Dá para começar com os produtos que mais saem e completar o catálogo depois, com o mesmo padrão.",
          },
        ],
      },
      { tipo: "bairros", titulo: "Bairros da Zona Leste que atendemos" },
      {
        tipo: "perguntas",
        titulo: "Dúvidas de fábricas e confecções",
        itens: [
          {
            q: "É preciso parar a produção?",
            a: "Não. Usamos uma área separada e pegamos as peças já prontas. Só evitamos ficar perto de máquina que vibre ou solte pó.",
          },
          {
            q: "Vocês vão até São Mateus, Itaquera ou São Miguel?",
            a: "Sim. Informe o bairro no contato, porque a distância influencia o deslocamento e o horário de chegada.",
          },
          {
            q: "Tenho só dez produtos. Vale a pena a visita?",
            a: "Se forem itens pequenos, o envio costuma compensar mais. Se forem grandes ou frágeis, a visita faz sentido mesmo com poucas peças.",
          },
          {
            q: "Meus clientes revendem. Eles podem usar as fotos?",
            a: "Avise isso no orçamento. O uso por revendedores entra no combinado, e você recebe arquivos prontos para repassar.",
          },
        ],
      },
      {
        tipo: "servicos",
        titulo: "Por onde uma fábrica costuma começar",
        itens: [
          {
            slug: "fotografo-de-produtos-para-site",
            motivo:
              "O conjunto básico em fundo branco, para a loja própria e os marketplaces usarem a mesma foto.",
          },
          {
            slug: "fotografia-de-bolsas-e-acessorios",
            motivo: "Para quem produz bolsas, cintos e mochilas e precisa mostrar costura e forro.",
          },
        ],
      },
    ],
    final: {
      titulo: "Tem coleção ou lote novo saindo?",
      texto:
        "Mande uma foto do estoque, o número de modelos e o bairro. Comparamos a sessão na sua fábrica com o envio das peças.",
    },
  },
  {
    slug: "zona-oeste",
    nome: "Zona Oeste",
    em: "na Zona Oeste",
    h1: "Fotógrafo de produtos na Zona Oeste para marcas com identidade própria",
    metaTitle: "Fotógrafo de Produtos na Zona Oeste de SP | Marcas",
    metaDescription:
      "Fotografia de produtos na Zona Oeste de São Paulo para ateliês, design, joias e restaurantes. Pinheiros, Vila Madalena, Itaim Bibi, Jardins, Lapa e Butantã.",
    resumo: "Para marcas autorais, ateliês, design e gastronomia.",
    lide: "Para ateliês, lojas de design e cozinhas de São Paulo que não querem parecer mais um catálogo.",
    cor: "marinho",
    grupos: [
      {
        t: "Ateliês, design e cafés",
        d: "Produção pequena, peças com história e dono por perto.",
        bairros: ["Pinheiros", "Vila Madalena", "Pompeia", "Perdizes"],
      },
      {
        t: "Moda, joias e alto padrão",
        d: "Vitrine cuidada e acesso combinado com o prédio.",
        bairros: ["Jardins", "Itaim Bibi"],
      },
      {
        t: "Galpões e comércio popular",
        d: "Mais área livre e facilidade para carga e descarga.",
        bairros: ["Lapa", "Vila Leopoldina", "Butantã"],
      },
    ],
    blocos: [
      {
        tipo: "texto",
        titulo: "Antes da luz, a direção",
        texto: [
          "Duas marcas de cerâmica em Pinheiros podem vender canecas parecidas e precisar de fotos opostas. Uma é silenciosa, com sombra longa e fundo cru. A outra é colorida e divertida. Se essa conversa não acontece antes, o resultado fica correto e sem personalidade.",
          "Por isso começamos pelas referências. Não precisa ser um documento pronto: uma pasta de imagens e respostas curtas bastam.",
        ],
        lista: [
          "Três marcas que você admira e o que gosta em cada uma",
          "Cores e materiais que já aparecem na sua embalagem",
          "O que você não quer ver de jeito nenhum",
          "Onde a foto vai aparecer primeiro: site, feed, vitrine ou imprensa",
        ],
        imagem: "cenario",
      },
      {
        tipo: "passos",
        titulo: "Como é acompanhar um dia de estúdio",
        intro:
          "Quem cuida da marca de perto costuma querer estar junto. Procuramos um estúdio de locação na região, conforme a disponibilidade, e você participa das escolhas.",
        imagem: "publicitaria",
        itens: [
          {
            t: "Mesa de objetos",
            d: "Separamos tecidos, pedras, louças e fundos. Você aponta o que tem a ver com a marca.",
          },
          {
            t: "Primeira composição",
            d: "Montamos uma cena só e ajustamos até todos concordarem. É a parte mais demorada, e é normal.",
          },
          {
            t: "Variações",
            d: "Com a cena aprovada, trocamos o produto, o corte e o formato para render mais imagens.",
          },
          {
            t: "Fundo limpo no final",
            d: "Guardamos um período para as fotos simples da loja virtual, com a mesma luz do restante.",
          },
        ],
      },
      {
        tipo: "trabalho",
        titulo: "Veludo que parece veludo",
        texto: [
          "Veludo absorve luz, e o preto vira uma mancha se a iluminação vier de frente. Aqui, a luz de lado desenha o pelo do tecido.",
          "A franja e a pedra têm brilho próprio e também precisavam aparecer. Em peça autoral, o detalhe é parte do preço.",
        ],
        fotos: ["bolsa-veludo-bordo", "bolsa-veludo-preta"],
      },
      {
        tipo: "cartoes",
        titulo: "Quatro tipos de marca, quatro cuidados",
        itens: [
          {
            t: "Feito à mão na Vila Madalena",
            d: "Cada unidade sai um pouco diferente. A foto mostra a marca da ferramenta e o esmalte irregular, e a legenda avisa que é assim mesmo.",
          },
          {
            t: "Móveis na Teodoro Sampaio e na Gabriel Monteiro da Silva",
            d: "Fotografamos no showroom. Afastamos o que compete com a peça e cuidamos para as linhas retas não entortarem na imagem.",
          },
          {
            t: "Joias nos Jardins e no Itaim Bibi",
            d: "A peça não sai da loja. Vamos até ela, com alguém da sua equipe presente do começo ao fim.",
          },
          {
            t: "Restaurantes, bares e cafés",
            d: "Menu novo e prato do mês pedem sessão curta, fora do horário de pico e com a cozinha avisada da ordem.",
          },
        ],
      },
      { tipo: "bairros", titulo: "De Pinheiros ao Butantã" },
      {
        tipo: "comparacao",
        titulo: "Fundo branco ou cenário? Geralmente, os dois",
        intro:
          "O erro comum é escolher um lado. Cada conjunto tem um trabalho, e os dois podem sair da mesma sessão.",
        lados: [
          {
            t: "Para a página do produto",
            itens: [
              "Fundo neutro e ângulo repetido",
              "Detalhe do material",
              "Todas as variações de cor",
            ],
          },
          {
            t: "Para apresentar a marca",
            itens: [
              "Cenário, sombra e cor da sua identidade",
              "Mais de um produto na mesma cena",
              "Cortes vertical e horizontal, com espaço para texto",
            ],
          },
        ],
      },
      {
        tipo: "servicos",
        titulo: "Combinações frequentes para marcas autorais",
        itens: [
          {
            slug: "fotografia-publicitaria-de-produtos",
            motivo: "A campanha de lançamento, com cenário criado para a sua paleta.",
          },
          {
            slug: "fotografo-de-joias",
            motivo: "Anéis, brincos e relógios no ateliê, com macro do acabamento.",
          },
          {
            slug: "fotografo-de-comida",
            motivo: "Cardápio, balcão e ambiente do café ou restaurante em uma só visita.",
          },
        ],
      },
      {
        tipo: "perguntas",
        titulo: "Perguntas de marcas e ateliês",
        itens: [
          {
            q: "Tenho diretor de arte. Vocês trabalham com ele?",
            a: "Sim. Ele pode mandar o roteiro antes e acompanhar a sessão. Em estúdio alugado, diga quantas pessoas vão, para escolhermos um espaço confortável.",
          },
          {
            q: "Dá para fotografar um sofá ou uma mesa no showroom?",
            a: "Sim. Pedimos fotos do espaço antes da visita para planejar a luz e o que precisa ser deslocado.",
          },
          {
            q: "Meu prédio exige autorização para equipamento. E agora?",
            a: "Informe a regra quando marcar. Mandamos os dados da equipe e a lista do que vamos levar, para você liberar na portaria.",
          },
          {
            q: "Ainda não tenho identidade visual definida. Posso fotografar?",
            a: "Pode. Nesse caso sugerimos começar pelo fundo neutro, que continua servindo depois que a marca mudar.",
          },
        ],
      },
    ],
    final: {
      titulo: "Mostre as referências da sua marca",
      texto:
        "Mande o perfil ou o site, três imagens de que você gosta e o que pretende lançar. Respondemos com uma ideia de caminho e o orçamento.",
    },
  },
  {
    slug: "zona-sul",
    nome: "Zona Sul",
    em: "na Zona Sul",
    h1: "Fotógrafo de produtos na Zona Sul, de Moema a Interlagos",
    metaTitle: "Fotógrafo de Produtos na Zona Sul de SP | Moema e Região",
    metaDescription:
      "Fotos de produtos na Zona Sul de São Paulo: Moema, Vila Mariana, Brooklin, Santo Amaro e Interlagos. Compare visita, envio e estúdio para o seu caso.",
    resumo: "Para beleza, saúde, gastronomia e comércio de bairro.",
    lide: "A região é grande demais para uma resposta só. Compare visita, envio e estúdio antes de pedir o orçamento.",
    cor: "marinho",
    grupos: [
      {
        t: "Mais perto do Ibirapuera",
        d: "Clínicas, marcas de beleza, restaurantes e lojas de rua.",
        bairros: ["Moema", "Vila Mariana", "Saúde", "Campo Belo"],
      },
      {
        t: "Eixo de escritórios",
        d: "Empresas com agenda apertada, portaria e elevador de serviço.",
        bairros: ["Brooklin", "Morumbi"],
      },
      {
        t: "Santo Amaro e Jabaquara",
        d: "Comércio intenso, lojas com muitos itens e indústria leve.",
        bairros: ["Santo Amaro", "Jabaquara"],
      },
      {
        t: "Extremo sul",
        d: "Pequenos negócios e lojas virtuais tocadas de casa.",
        bairros: ["Campo Limpo", "Capão Redondo", "Interlagos"],
      },
    ],
    blocos: [
      {
        tipo: "tabela",
        titulo: "Visita, envio ou estúdio: o que compensa para você",
        intro:
          "De um bairro a outro da Zona Sul, o deslocamento pode pesar mais que a própria sessão. Encontre a situação mais parecida com a sua.",
        colunas: ["Sua situação", "Caminho sugerido", "Por quê"],
        linhas: [
          [
            "Poucos cosméticos, velas ou acessórios",
            "Envio",
            "Cabem em uma caixa e você não paga deslocamento",
          ],
          [
            "Cardápio de restaurante ou confeitaria",
            "Visita",
            "O prato perde a aparência em minutos e precisa sair direto da cozinha",
          ],
          [
            "Equipamento de clínica ou de escritório",
            "Visita",
            "É pesado, caro e já está instalado onde será usado",
          ],
          [
            "Loja com centenas de itens",
            "Visita, concentrada em um dia",
            "Uma montagem só atende todas as categorias",
          ],
          [
            "Lançamento com várias pessoas para aprovar",
            "Estúdio alugado",
            "Todos veem a foto na hora e decidem juntos",
          ],
          [
            "Loja virtual que funciona em casa",
            "Envio ou visita",
            "Depende do tamanho das peças e de haver uma sala livre",
          ],
        ],
      },
      { tipo: "bairros", titulo: "Quatro Zonas Sul diferentes" },
      {
        tipo: "texto",
        titulo: "Cosméticos e suplementos: o rótulo manda",
        texto: [
          "Em beleza e saúde, o cliente lê antes de comprar. Se o brilho do frasco cobre o nome do ativo ou a quantidade, a foto falhou, por mais bonita que seja.",
          "Frasco curvo, tampa metálica e plástico transparente refletem de formas diferentes. Cada material pede a sua luz, mesmo dentro da mesma linha.",
        ],
        lista: [
          "Separe a embalagem mais perfeita do lote, sem amassado nem cola aparente",
          "Confirme se o rótulo é o definitivo",
          "Para mostrar textura de creme ou cápsula, reserve uma unidade para abrir",
          "Envie a arte do rótulo se a cor precisar ser exata",
        ],
        imagem: "rotulo",
      },
      {
        tipo: "trabalho",
        titulo: "Rótulo legível, cápsula à vista",
        texto: [
          "Neste frasco de suplemento, a tampa aberta e as cápsulas mostram o que vem dentro sem cobrir a marca.",
          "O plástico branco em fundo branco é o ponto difícil: a borda precisa aparecer, sem deixar o fundo cinza.",
        ],
        fotos: ["frasco-suplemento-capsulas"],
      },
      {
        tipo: "comparacao",
        titulo: "Foto para o aplicativo não é foto para o salão",
        intro:
          "Muitos restaurantes usam a mesma imagem no delivery e na mesa. Vale separar, porque o cliente vê de formas bem diferentes.",
        lados: [
          {
            t: "No aplicativo de entrega",
            itens: [
              "Prato visto de cima ou bem de perto",
              "Fundo simples, que funciona em tela pequena",
              "A porção como ela chega na embalagem",
            ],
          },
          {
            t: "No cardápio e nas redes",
            itens: [
              "Mesa, talheres e luz do ambiente",
              "Detalhe de textura e vapor",
              "Espaço livre para preço ou texto",
            ],
          },
        ],
      },
      {
        tipo: "atendimento",
        titulo: "Está longe? Comece pelo envio",
        texto: [
          "Quem vende do Capão Redondo ou de Interlagos não precisa atravessar a cidade. Você combina o briefing, manda as peças e aprova tudo pelo celular.",
          "Se a visita for melhor, juntar os produtos em um único dia faz o deslocamento render. Duas lojas vizinhas também podem combinar a mesma data.",
        ],
        modalidade: "envie-seu-produto",
      },
      {
        tipo: "perguntas",
        titulo: "Antes de marcar na Zona Sul",
        itens: [
          {
            q: "Vocês atendem mesmo os bairros mais afastados?",
            a: "Sim, incluindo Campo Limpo, Capão Redondo e Interlagos. O deslocamento aparece no orçamento antes de você fechar.",
          },
          {
            q: "Posso receber vocês em casa?",
            a: "Pode. Precisamos de uma área livre, um ponto de energia e alguém para acompanhar.",
          },
          {
            q: "Fotografam dentro de clínica ou consultório?",
            a: "Sim, para produtos e equipamentos. Marcamos entre atendimentos e não fotografamos pacientes.",
          },
          {
            q: "A embalagem ainda vai mudar. Espero?",
            a: "Se a mudança for no rótulo, é melhor esperar. A foto com embalagem antiga confunde quem recebe o produto novo.",
          },
        ],
      },
      {
        tipo: "servicos",
        titulo: "Para ver em detalhe",
        itens: [
          {
            slug: "fotografia-de-embalagens-e-suplementos",
            motivo: "Potes, frascos e rótulos, com o conteúdo à mostra quando fizer sentido.",
          },
          {
            slug: "fotografo-de-comida",
            motivo: "Como organizamos a cozinha e a ordem dos pratos no dia da visita.",
          },
        ],
      },
    ],
    final: {
      titulo: "Conte o bairro e o tamanho do produto",
      texto:
        "Com essas duas informações já dá para dizer se a visita vale a pena ou se é melhor enviar. A quantidade de fotos completa o orçamento.",
    },
  },
  {
    slug: "zona-norte",
    nome: "Zona Norte",
    em: "na Zona Norte",
    h1: "Fotógrafo de produtos na Zona Norte para feiras e distribuidoras",
    metaTitle: "Fotógrafo de Produtos na Zona Norte de SP | Feiras",
    metaDescription:
      "Fotos de produtos na Zona Norte de São Paulo para expositores, distribuidoras e lojas. Santana, Vila Guilherme, Vila Maria, Casa Verde e Freguesia do Ó.",
    resumo: "Para distribuidoras, expositores de feiras e lojas de bairro.",
    lide: "Catálogo com centenas de códigos ou estande com data marcada: em São Paulo, os dois passam por aqui.",
    cor: "bordo",
    grupos: [
      {
        t: "Feiras e logística",
        d: "Expo Center Norte, Distrito Anhembi, transportadoras e galpões junto à Marginal Tietê.",
        bairros: ["Vila Guilherme", "Vila Maria", "Santana"],
      },
      {
        t: "Comércio de rua",
        d: "Lojas que vendem no balcão, no WhatsApp e pela internet.",
        bairros: ["Tucuruvi", "Casa Verde", "Mandaqui"],
      },
      {
        t: "Noroeste e limite norte",
        d: "Fabricantes pequenos, confeitarias e negócios de família.",
        bairros: ["Freguesia do Ó", "Pirituba", "Jaçanã"],
      },
    ],
    blocos: [
      {
        tipo: "passos",
        titulo: "Vai expor em feira? Planeje de trás para frente",
        intro:
          "A data do evento não muda. Comece por ela e volte etapa por etapa até descobrir quando os produtos precisam estar prontos para a foto.",
        imagem: "still",
        itens: [
          {
            t: "Montagem do estande",
            d: "Painéis e testeiras já precisam estar impressos e entregues no pavilhão.",
          },
          {
            t: "Gráfica",
            d: "Pergunte o prazo de impressão e o tamanho final. Painel grande exige arquivo maior que o do site.",
          },
          {
            t: "Diagramação",
            d: "Quem monta o catálogo precisa das fotos tratadas e nomeadas para não trocar produto.",
          },
          {
            t: "Aprovação das fotos",
            d: "Defina uma pessoa para aprovar. Muita gente opinando é o que mais atrasa.",
          },
          {
            t: "Sessão",
            d: "Só agora entra a câmera. Se um lançamento ainda não chegou, separe um período só para ele.",
          },
        ],
      },
      {
        tipo: "tabela",
        titulo: "Catálogo grande se resolve na planilha",
        intro:
          "Parafuso, conexão, embalagem, autopeça: itens quase iguais viram confusão sem código. Veja um exemplo de lista que deixa cada arquivo no lugar certo.",
        colunas: ["Código", "Produto", "Fotos", "Nome do arquivo"],
        linhas: [
          ["4021", "Torneira de parede cromada", "Frente, lado e rosca", "4021-1, 4021-2, 4021-3"],
          ["4022", "Torneira de mesa cromada", "Frente, lado e rosca", "4022-1, 4022-2, 4022-3"],
          ["4022-P", "Torneira de mesa preta", "Só a frente", "4022-P-1"],
          ["KIT-07", "Kit de reparo com cinco peças", "Conjunto aberto", "KIT-07-1"],
        ],
      },
      {
        tipo: "texto",
        titulo: "Um ponto de foto dentro do galpão",
        texto: [
          "Em distribuidora, o que consome tempo é buscar e devolver mercadoria. Montamos a mesa perto do estoque, sua equipe abastece de um lado e retira do outro, e a câmera não sai do lugar.",
          "Quanto mais organizada a fila, mais itens cabem no dia. Vale preparar o seguinte:",
        ],
        lista: [
          "Uma unidade de cada código, já fora da caixa e limpa",
          "Itens na mesma ordem da planilha",
          "Área protegida de poeira e da rota das empilhadeiras",
          "Portão fechado perto da mesa, para a luz do dia não mudar a cor",
        ],
        imagem: "caixa",
      },
      {
        tipo: "trabalho",
        titulo: "Metal sem o reflexo do galpão",
        texto: [
          "Inox funciona como espelho e mostra tudo o que está em volta. Nesta garrafa, as faixas claras e escuras foram controladas para desenhar o cilindro.",
          "A tampa aparece ao lado, com a alça. Em um catálogo, isso evita a pergunta sobre o que acompanha o produto.",
        ],
        fotos: ["garrafa-termica-inox"],
      },
      {
        tipo: "servicos",
        titulo: "Formatos para catálogo, painel e balcão",
        itens: [
          {
            slug: "fotografo-still",
            motivo: "Uma imagem de impacto para o painel do estande ou a capa do catálogo.",
          },
          {
            slug: "fotografo-de-produtos-para-site",
            motivo: "Fundo branco em série, com nome de arquivo igual ao código do sistema.",
          },
          {
            slug: "fotografo-de-comida",
            motivo: "Doces, pães e congelados fotografados no local, com a produção do dia.",
          },
        ],
      },
      {
        tipo: "atendimento",
        titulo: "Loja em Santana ou no Tucuruvi? Uma visita rende para tudo",
        texto: [
          "Quem vende na Voluntários da Pátria ou perto do metrô Tucuruvi costuma atender no balcão e no WhatsApp ao mesmo tempo. Na mesma visita fazemos fotos dos produtos para a loja virtual e cortes verticais para mensagem e redes.",
          "Móveis e decoração, comuns na Vila Guilherme, são fotografados no próprio salão, com o espaço avaliado antes.",
        ],
        modalidade: "no-seu-local",
      },
      {
        tipo: "perguntas",
        titulo: "Dúvidas de expositores e distribuidoras",
        itens: [
          {
            q: "Tenho uma feira chegando. Dá tempo?",
            a: "Depende da quantidade e da agenda. Envie a data e a lista de produtos e respondemos se o prazo é viável.",
          },
          {
            q: "Os arquivos podem sair com o código do meu sistema?",
            a: "Sim. Envie a planilha com os códigos antes da sessão e combinamos o padrão de nomes.",
          },
          {
            q: "A mesma foto serve para o painel e para o site?",
            a: "Serve, se isso for combinado antes. Entregamos um arquivo grande para impressão e outro leve para a internet.",
          },
          {
            q: "Vocês fotografam o estande montado?",
            a: "Nosso foco é o produto. Se precisar de fotos do evento, conte no contato e avaliamos.",
          },
        ],
      },
      { tipo: "bairros", titulo: "Da Vila Maria a Pirituba" },
    ],
    final: {
      titulo: "Qual é a data da sua feira?",
      texto:
        "Mande o dia do evento ou a planilha de códigos, com o bairro onde está a mercadoria. Dizemos o que é possível fazer e quanto custa.",
    },
  },
];

export const areas = dados.map((a) => ({ ...a, bairros: a.grupos.flatMap((g) => g.bairros) }));

export type Area = (typeof areas)[number];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);

/** URLs antigas de bairro, incorporadas às páginas de zona. */
export const redirecionamentos: Record<string, string> = {
  pinheiros: "zona-oeste",
  "vila-madalena": "zona-oeste",
  "itaim-bibi": "zona-oeste",
  moema: "zona-sul",
};
