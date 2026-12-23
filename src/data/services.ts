import type { IlustraId } from "./ilustracoes";
import type { ModalidadeSlug } from "./modalidades";

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  nome: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  resumo: string;
  /** Imagem ilustrativa. Os trabalhos reais ficam só no portfólio. */
  imagem: IlustraId;
  cor: "bordo" | "marinho" | "areia";
  texto: string[];
  usos: string[];
  cuidados: { t: string; d: string }[];
  modalidade: ModalidadeSlug;
  porque: string;
  faq: Faq[];
  relacionados: string[];
}

export const services: Service[] = [
  {
    slug: "fotografo-de-produtos-para-site",
    nome: "Fotos para e-commerce",
    h1: "Fotografia de produtos para e-commerce e marketplaces",
    metaTitle: "Fotografia de Produtos para E-commerce em São Paulo",
    metaDescription:
      "Fotos de produtos em fundo branco para loja virtual, Mercado Livre, Shopee e Amazon. Envie seus produtos ou receba nossa equipe em São Paulo. Peça orçamento.",
    resumo: "Fundo branco, mesmo enquadramento e cor fiel em todo o catálogo da sua loja.",
    imagem: "ecommerce",
    cor: "bordo",
    texto: [
      "Na loja virtual, a foto faz o papel de pegar o produto na mão. Ela precisa mostrar forma, cor, acabamento e tamanho sem deixar dúvida, e precisa fazer isso do mesmo jeito em todos os itens do catálogo.",
      "Por isso definimos um padrão antes de começar: ângulo, distância, luz e espaço em volta do produto. Quando o mesmo modelo existe em duas cores, o enquadramento fica igual, para que o cliente compare apenas o que muda.",
    ],
    usos: [
      "Loja própria (Shopify, Nuvemshop, VTEX, Tray e outras)",
      "Anúncios no Mercado Livre, Shopee, Amazon e Magalu",
      "Catálogo digital e tabela para revendedores",
      "Anúncios e redes sociais",
    ],
    cuidados: [
      {
        t: "Padrão entre os itens",
        d: "Definimos a primeira foto com você. Ela vira a referência de luz e enquadramento para as demais.",
      },
      {
        t: "Cor próxima do real",
        d: "A cor errada gera troca e devolução. Ajustamos a cor comparando a foto com a peça.",
      },
      {
        t: "Ângulos que respondem dúvidas",
        d: "Frente, verso, interior, detalhe do material e escala, conforme o que o comprador precisa ver.",
      },
      {
        t: "Arquivos para cada canal",
        d: "Combinamos no orçamento as medidas e os formatos que sua loja e seus marketplaces pedem.",
      },
    ],
    modalidade: "envie-seu-produto",
    porque:
      "Para catálogos de itens pequenos e médios, enviar os produtos costuma ser o caminho mais simples: você não para a operação para acompanhar a sessão.",
    faq: [
      {
        q: "As fotos servem para o Mercado Livre?",
        a: "Sim. Produzimos a foto de capa em fundo branco e as imagens complementares. Informe no orçamento em quais canais você vende, para prepararmos os arquivos nas medidas certas.",
      },
      {
        q: "Quantas fotos preciso por produto?",
        a: "Depende do item. Um produto simples pode ser resolvido com poucas imagens. Peças com interior, textura ou funcionamento pedem mais ângulos. Sugerimos a quantidade ao ver seu produto.",
      },
      {
        q: "Posso mandar o mesmo produto em várias cores?",
        a: "Pode. Mantemos o mesmo enquadramento em todas as variações, para o cliente comparar com facilidade.",
      },
      {
        q: "Preciso acompanhar a sessão?",
        a: "Não. Você envia os produtos, nós fotografamos e apresentamos as imagens para sua aprovação antes de finalizar.",
      },
    ],
    relacionados: [
      "fotografia-de-bolsas-e-acessorios",
      "fotografia-de-embalagens-e-suplementos",
      "fotografo-still",
    ],
  },
  {
    slug: "fotografia-de-bolsas-e-acessorios",
    nome: "Bolsas e acessórios",
    h1: "Fotografia de bolsas e acessórios em São Paulo",
    metaTitle: "Fotografia de Bolsas e Acessórios em São Paulo",
    metaDescription:
      "Fotografia de bolsas e acessórios para loja virtual e lookbook: veludo, tecido, franjas e ferragens com textura e cor fiéis. Envie a coleção e peça orçamento.",
    resumo: "Textura, caimento e detalhes que fazem a peça parecer o que ela é.",
    imagem: "bolsas",
    cor: "bordo",
    texto: [
      "Bolsa é um produto difícil de fotografar bem. A alça cai, a franja embola, o tecido amassa e o preto vira uma mancha sem detalhe. Boa parte do trabalho acontece antes do clique, na preparação da peça.",
      "Cada acabamento traz um desafio: o veludo muda de tom conforme a direção da luz, o cetim escuro precisa de recorte de luz para ganhar volume e as franjas precisam ficar soltas e alinhadas.",
    ],
    usos: [
      "Loja virtual e marketplaces",
      "Lançamento de coleção",
      "Catálogo para lojistas",
      "Redes sociais e anúncios",
    ],
    cuidados: [
      {
        t: "Peças escuras com detalhe",
        d: "Iluminamos para separar dobras, costuras e textura, mesmo em veludo preto ou tecido azul-marinho.",
      },
      {
        t: "Alças e franjas no lugar",
        d: "Montamos a peça para a silhueta ficar limpa, sem esconder como ela é de verdade.",
      },
      {
        t: "Ferragens e pedras",
        d: "Controlamos o reflexo em pérolas, metais e fechos para que apareçam sem estourar.",
      },
      {
        t: "Coleção com unidade",
        d: "Modelos e cores diferentes seguem a mesma escala e o mesmo fundo.",
      },
    ],
    modalidade: "envie-seu-produto",
    porque:
      "Bolsas viajam bem quando embaladas com enchimento interno. Você envia a coleção e aprova as fotos à distância.",
    faq: [
      {
        q: "Vocês preparam a bolsa antes de fotografar?",
        a: "Sim. Ajustamos enchimento, alças e franjas e limpamos poeira e fios soltos. Se a peça chegar com defeito, avisamos você antes de fotografar.",
      },
      {
        q: "Dá para fotografar o interior?",
        a: "Dá. Bolsos, forro e etiqueta ajudam o cliente a decidir. Inclua isso no pedido de orçamento.",
      },
      {
        q: "Fazem foto com modelo?",
        a: "O foco aqui é o produto. Se você precisa de foto com modelo, conte no contato e avaliamos a produção, que tem custos próprios.",
      },
      {
        q: "Como embalar as bolsas para envio?",
        a: "Use enchimento de papel por dentro, proteja ferragens e franjas e evite dobrar a alça. Temos um guia com o passo a passo.",
      },
    ],
    relacionados: [
      "fotografo-de-produtos-para-site",
      "fotografia-de-texteis-e-aviamentos",
      "fotografo-de-joias",
    ],
  },
  {
    slug: "fotografia-de-embalagens-e-suplementos",
    nome: "Embalagens e suplementos",
    h1: "Fotografia de embalagens, suplementos e cosméticos",
    metaTitle: "Fotografia de Embalagens e Suplementos em São Paulo",
    metaDescription:
      "Fotografia de frascos, potes, suplementos e cosméticos com rótulo legível e fundo branco ou ambientado. Envie o produto ou agende em São Paulo.",
    resumo: "Rótulo nítido, plástico sem reflexo estourado e conteúdo à mostra.",
    imagem: "embalagens",
    cor: "marinho",
    texto: [
      "Em embalagem, o rótulo é o produto. Se o nome, o peso ou a composição não aparecem com clareza, a foto não cumpre a função. O desafio é iluminar uma superfície curva e brilhante sem que o reflexo cubra o texto.",
      "Na foto do suplemento, o frasco aberto, a tampa apoiada e as cápsulas no primeiro plano mostram de uma vez o que o cliente recebe: a embalagem, o tipo de dose e a cor do conteúdo.",
    ],
    usos: [
      "Página de produto e marketplaces",
      "Apresentação para farmácias e distribuidores",
      "Anúncios e redes sociais",
      "Catálogo de linha",
    ],
    cuidados: [
      {
        t: "Rótulo legível",
        d: "Posicionamos luz e câmera para o texto principal ficar nítido e sem distorção aparente.",
      },
      {
        t: "Branco sobre branco",
        d: "Frascos claros precisam de contorno para não sumir no fundo. Resolvemos isso na luz, antes da edição.",
      },
      {
        t: "Conteúdo à mostra",
        d: "Cápsulas, pó, creme ou textura entram em cena quando ajudam a entender o produto.",
      },
      {
        t: "Linha completa",
        d: "Tamanhos e versões diferentes mantêm proporção e alinhamento entre si.",
      },
    ],
    modalidade: "envie-seu-produto",
    porque:
      "São itens leves e fáceis de enviar. Mande mais de uma unidade, para escolhermos a embalagem sem riscos nem amassados.",
    faq: [
      {
        q: "Preciso mandar mais de uma unidade?",
        a: "É o ideal. Com duas ou três unidades escolhemos a que tem o melhor rótulo e podemos abrir uma delas para mostrar o conteúdo.",
      },
      {
        q: "Dá para fotografar antes de a embalagem final ficar pronta?",
        a: "Sim, com um protótipo impresso em boa qualidade. A foto mostrará exatamente o protótipo enviado.",
      },
      {
        q: "Vocês conferem as informações do rótulo?",
        a: "Não. A revisão de texto e das regras do setor é responsabilidade da marca. Nós garantimos que o rótulo apareça com nitidez.",
      },
      {
        q: "Fazem foto ambientada?",
        a: "Sim. Podemos compor com ingredientes, superfícies e cores da marca. Envie referências junto com o pedido.",
      },
    ],
    relacionados: ["fotografo-de-produtos-para-site", "fotografia-publicitaria-de-produtos", "fotografo-still"],
  },
  {
    slug: "fotografia-de-texteis-e-aviamentos",
    nome: "Têxteis e aviamentos",
    h1: "Fotografia de tecidos, fitas e aviamentos",
    metaTitle: "Fotografia de Tecidos e Aviamentos em São Paulo",
    metaDescription:
      "Fotografia de tecidos, fitas, cadarços e aviamentos para catálogo e loja virtual, com trama, brilho e cor visíveis. Atendimento em toda a cidade de São Paulo.",
    resumo: "Trama, brilho e tom de cada cor da cartela, sem achatar o material.",
    imagem: "texteis",
    cor: "areia",
    texto: [
      "Quem compra aviamento pela internet quer saber três coisas: a cor, a trama e o acabamento. Uma foto chapada esconde as três. Por isso usamos luz lateral, que faz o relevo do tecido aparecer.",
      "Fitas e rolos são fotografados na mesma posição, em todas as cores. Um rolo menor apoiado sobre o maior mostra a largura e o brilho, e a superfície plana revela a trama.",
    ],
    usos: [
      "Catálogo para confecções e atacado",
      "Loja virtual de aviamentos",
      "Cartela de cores digital",
      "Material para representantes",
    ],
    cuidados: [
      { t: "Relevo da trama", d: "A direção da luz é escolhida para revelar o desenho do tecido." },
      { t: "Cartela consistente", d: "Todas as cores na mesma posição e com a mesma luz." },
      {
        t: "Cores próximas",
        d: "Tons parecidos, como marrom e café, precisam continuar distinguíveis na tela.",
      },
      {
        t: "Noção de medida",
        d: "Mostramos largura e espessura com uma composição clara ou, se preferir, com referência de escala.",
      },
    ],
    modalidade: "no-seu-local",
    porque:
      "Cartelas grandes e rolos pesados dão trabalho para transportar. Em muitos casos vale montar a estrutura no seu estoque.",
    faq: [
      {
        q: "Dá para fotografar uma cartela inteira de cores?",
        a: "Sim. Organizamos a sequência antes da sessão e mantemos a mesma posição em todas as cores.",
      },
      {
        q: "A cor da foto será idêntica à do tecido?",
        a: "Chegamos o mais perto possível, mas cada tela mostra a cor de um jeito. Para venda técnica, recomendamos manter também a amostra física.",
      },
      {
        q: "Vocês vão até a confecção ou a loja?",
        a: "Sim, em toda a cidade de São Paulo. Precisamos de um espaço livre e de um ponto de energia.",
      },
    ],
    relacionados: [
      "fotografia-de-bolsas-e-acessorios",
      "fotografo-de-produtos-para-site",
      "fotografo-still",
    ],
  },
  {
    slug: "fotografia-publicitaria-de-produtos",
    nome: "Fotografia publicitária",
    h1: "Fotografia publicitária de produtos",
    metaTitle: "Fotografia Publicitária de Produtos em São Paulo",
    metaDescription:
      "Fotografia publicitária de produtos em São Paulo para campanhas, anúncios, lançamentos e redes sociais, com cor, cenário e composição planejados para a marca.",
    resumo: "Imagens com cor, cenário e intenção para campanhas e lançamentos.",
    imagem: "publicitaria",
    cor: "bordo",
    texto: [
      "A foto de catálogo informa. A foto publicitária chama atenção e cria desejo. Aqui a cor do fundo, o cenário, a sombra e o recorte trabalham para a mensagem da campanha.",
      "O ponto de partida é onde a imagem vai aparecer. Um anúncio vertical no celular, um banner de site e uma embalagem pedem espaços, proporções e níveis de detalhe diferentes. Planejamos a composição já pensando no texto que entrará sobre ela.",
    ],
    usos: [
      "Anúncios em redes sociais e buscadores",
      "Banner e página de lançamento",
      "Material de ponto de venda",
      "Apresentação da marca",
    ],
    cuidados: [
      {
        t: "Ideia antes da câmera",
        d: "Reunimos referências, cores e mensagem e combinamos a direção visual com você.",
      },
      {
        t: "Espaço para o texto",
        d: "A composição já prevê onde entram título, preço e logotipo.",
      },
      {
        t: "Versões por formato",
        d: "Vertical, quadrado e horizontal são planejados na captura, não improvisados no corte.",
      },
      {
        t: "Tratamento com limite",
        d: "Limpamos e valorizamos a imagem sem prometer algo que o produto não é.",
      },
    ],
    modalidade: "acompanhe-no-estudio",
    porque:
      "Em campanha, decidir na hora faz diferença. Com um estúdio alugado, você acompanha a montagem e aprova cada composição.",
    faq: [
      {
        q: "Qual a diferença para a foto de e-commerce?",
        a: "A foto de e-commerce segue um padrão e mostra o produto com clareza. A publicitária cria uma cena para comunicar uma ideia, então exige mais planejamento e mais tempo por imagem.",
      },
      {
        q: "Vocês cuidam dos objetos de cena?",
        a: "Podemos incluir a busca de objetos e fundos no orçamento, ou usar o que a marca já tem.",
      },
      {
        q: "Posso usar as fotos em anúncio pago?",
        a: "Os usos da imagem ficam definidos no orçamento. Informe onde pretende veicular para deixarmos isso claro desde o início.",
      },
      {
        q: "A agência por trás do site pode criar a campanha?",
        a: "Sim. O projeto faz parte da Isaques Estúdios, agência de publicidade. Se você precisar de peças ou anúncios, pode pedir no mesmo contato.",
      },
    ],
    relacionados: [
      "fotografo-still",
      "fotografia-de-embalagens-e-suplementos",
      "fotografia-de-bolsas-e-acessorios",
    ],
  },
  {
    slug: "fotografo-still",
    nome: "Fotografia still",
    h1: "Fotografia still de produtos em São Paulo",
    metaTitle: "Fotografia Still de Produtos em São Paulo",
    metaDescription:
      "Fotografia still para catálogo, site e campanha: produto parado, luz controlada e acabamento limpo. Metal, vidro e tecido. Peça orçamento em São Paulo.",
    resumo: "Produto parado, luz controlada e atenção a cada reflexo.",
    imagem: "still",
    cor: "marinho",
    texto: [
      "Still é a fotografia de objetos parados. Parece simples, mas é onde a luz mais aparece: cada material devolve a luz de um jeito, e o trabalho é controlar o que o objeto reflete.",
      "A garrafa de inox é um bom exemplo. Metal funciona como espelho. Em vez de iluminar a garrafa, iluminamos o que ela reflete, criando a faixa clara que desenha a curva do corpo e separa a peça do fundo branco.",
    ],
    usos: [
      "Catálogos e fichas de produto",
      "Site institucional e loja virtual",
      "Imprensa e apresentações",
      "Campanhas com foco no objeto",
    ],
    cuidados: [
      {
        t: "Metal e vidro",
        d: "Controlamos os reflexos para mostrar o volume, sem manchas nem a sombra da câmera.",
      },
      {
        t: "Peças abertas",
        d: "Tampa, interior e acessórios entram na composição quando ajudam a entender o uso.",
      },
      {
        t: "Foco onde importa",
        d: "Ajustamos a nitidez para o detalhe que vende: textura, encaixe ou acabamento.",
      },
      { t: "Fundo coerente", d: "Branco, cor ou superfície, conforme o uso da imagem." },
    ],
    modalidade: "envie-seu-produto",
    porque:
      "Objetos pequenos e médios podem ser enviados. Em peças frágeis ou de muito valor, combinamos o atendimento no seu local.",
    faq: [
      {
        q: "O que é fotografia still?",
        a: "É a fotografia de objetos inanimados, com composição e luz controladas. É usada em catálogos, lojas virtuais e publicidade.",
      },
      {
        q: "Still é só fundo branco?",
        a: "Não. O fundo pode ser branco, colorido ou uma superfície com textura. O que define o still é o objeto parado e a luz planejada.",
      },
      {
        q: "Vocês fotografam produtos que refletem muito?",
        a: "Sim. Metal, vidro e plástico brilhante pedem mais tempo de preparação, e isso entra no orçamento.",
      },
    ],
    relacionados: [
      "fotografia-publicitaria-de-produtos",
      "fotografo-de-joias",
      "fotografo-de-produtos-para-site",
    ],
  },
  {
    slug: "fotografo-de-comida",
    nome: "Comida e cardápio",
    h1: "Fotógrafo de comida para restaurantes e marcas",
    metaTitle: "Fotógrafo de Comida e Cardápio em São Paulo",
    metaDescription:
      "Fotos de comida para cardápio, delivery e redes sociais. Atendimento no seu restaurante em toda a cidade de São Paulo, com o prato recém-preparado.",
    resumo: "O prato como ele sai da cozinha, fotografado no seu restaurante.",
    imagem: "comida",
    cor: "areia",
    texto: [
      "Comida tem hora. O queijo firma, a folha murcha, o gelo derrete. Por isso o melhor lugar para fotografar um cardápio quase sempre é o próprio restaurante, com o prato saindo da cozinha direto para a câmera.",
      "Antes da sessão montamos com você a ordem dos pratos, começando pelos que aguentam mais tempo. Assim a cozinha não para e cada item é fotografado no ponto certo.",
    ],
    usos: [
      "Cardápio impresso e digital",
      "Aplicativos de entrega",
      "Perfil no Google e redes sociais",
      "Embalagem de alimentos",
    ],
    cuidados: [
      {
        t: "Sequência planejada",
        d: "Organizamos a ordem dos pratos com a cozinha para reduzir espera e desperdício.",
      },
      {
        t: "Porção verdadeira",
        d: "A foto deve mostrar o que o cliente recebe. Isso evita reclamação e avaliação ruim.",
      },
      {
        t: "Padrão de cardápio",
        d: "Mesmo ângulo e mesma luz por categoria, para o menu ficar organizado.",
      },
      {
        t: "Corte para aplicativo",
        d: "Deixamos folga em volta do prato para os diferentes cortes de tela.",
      },
    ],
    modalidade: "no-seu-local",
    porque:
      "O prato precisa estar fresco. Vamos até a sua cozinha e montamos a luz em uma mesa do salão ou em outro espaço livre.",
    faq: [
      {
        q: "Preciso fechar o restaurante?",
        a: "Não necessariamente. Horários antes da abertura ou entre os turnos costumam funcionar bem.",
      },
      {
        q: "Quem prepara os pratos?",
        a: "A equipe da sua cozinha. Nós orientamos a montagem para a câmera e cuidamos de luz e composição.",
      },
      {
        q: "As fotos servem para aplicativos de entrega?",
        a: "Sim. Informe quais aplicativos você usa, para planejarmos o enquadramento de acordo.",
      },
      {
        q: "Fotografam bebidas?",
        a: "Sim. Copos e garrafas refletem bastante, então reserve um tempo próprio para elas na agenda.",
      },
    ],
    relacionados: [
      "fotografia-de-embalagens-e-suplementos",
      "fotografia-publicitaria-de-produtos",
      "fotografo-still",
    ],
  },
  {
    slug: "fotografo-de-joias",
    nome: "Joias e relógios",
    h1: "Fotógrafo de joias e relógios em São Paulo",
    metaTitle: "Fotógrafo de Joias e Relógios em São Paulo",
    metaDescription:
      "Fotografia de joias, semijoias e relógios com reflexo controlado e detalhe de perto. Atendimento no seu ateliê ou loja em São Paulo. Peça orçamento.",
    resumo: "Brilho sem estourar e detalhe de perto, no seu ateliê ou loja.",
    imagem: "joias",
    cor: "marinho",
    texto: [
      "Joia é pequena, brilhante e mostra qualquer poeira. De perto, uma marca de dedo vira o assunto da foto. O trabalho pede limpeza cuidadosa, luz difusa e paciência para posicionar cada peça.",
      "Também pede cuidado com a segurança. Para peças de valor, o mais indicado é fotografar onde elas já estão guardadas, com alguém da sua equipe acompanhando tudo.",
    ],
    usos: [
      "Loja virtual de joias e semijoias",
      "Catálogo de coleção",
      "Redes sociais",
      "Apresentação para revendedores",
    ],
    cuidados: [
      {
        t: "Reflexo controlado",
        d: "Luz difusa para o metal mostrar a forma, e não o ambiente em volta.",
      },
      { t: "Pedra com vida", d: "Um ponto de luz separado traz o brilho sem apagar a cor." },
      {
        t: "Limpeza na hora",
        d: "Cada peça é limpa antes do clique, o que reduz a edição depois.",
      },
      { t: "Cor do metal", d: "Ouro amarelo, rosé e prata precisam continuar diferentes na tela." },
    ],
    modalidade: "no-seu-local",
    porque:
      "A peça não precisa sair da loja. Montamos uma estrutura compacta em uma sala sua, com acompanhamento da sua equipe.",
    faq: [
      {
        q: "Preciso enviar as joias?",
        a: "Não. Para peças de valor recomendamos que a sessão aconteça no seu espaço, com alguém da sua equipe presente.",
      },
      {
        q: "Fotografam semijoias em quantidade?",
        a: "Sim. Para volume, definimos uma posição padrão por tipo de peça, o que dá ritmo à sessão e unidade ao catálogo.",
      },
      {
        q: "Do que vocês precisam no local?",
        a: "De uma mesa firme, um ponto de energia e, se possível, uma sala em que dê para controlar a luz.",
      },
    ],
    relacionados: [
      "fotografo-still",
      "fotografia-de-bolsas-e-acessorios",
      "fotografo-de-produtos-para-site",
    ],
  },
  {
    slug: "fotografo-de-motos",
    nome: "Motos",
    h1: "Fotógrafo de motos em São Paulo",
    metaTitle: "Fotógrafo de Motos em São Paulo para Lojas e Marcas",
    metaDescription:
      "Fotos de motos para revendas, marcas e customizadores. Vamos até a sua loja ou oficina em toda a cidade de São Paulo. Veja como funciona e peça orçamento.",
    resumo: "Vamos até a sua loja ou oficina fotografar a moto onde ela está.",
    imagem: "motos",
    cor: "bordo",
    texto: [
      "Moto reúne quase todos os desafios da fotografia de produto em um objeto só: tanque que reflete como espelho, metal escovado, borracha preta e peças pequenas. E ela não cabe em uma caixa de correio.",
      "Por isso o atendimento é no local. Avaliamos o espaço com você, por fotos, antes da visita. Com isso já chegamos sabendo onde posicionar a moto e que luz levar.",
    ],
    usos: [
      "Anúncios de revenda",
      "Portfólio de customização",
      "Catálogo de peças e acessórios",
      "Redes sociais da loja",
    ],
    cuidados: [
      {
        t: "Reflexo no tanque",
        d: "Posicionamos a luz para desenhar as curvas, sem mostrar a loja inteira refletida.",
      },
      {
        t: "Sequência de ângulos",
        d: "Laterais, frente, traseira, painel e motor na mesma ordem para todas as motos.",
      },
      {
        t: "Detalhes que contam",
        d: "Estado dos pneus, acabamento e peças especiais ajudam a vender sem visita.",
      },
      {
        t: "Fundo organizado",
        d: "Orientamos a preparação do espaço para a moto ser o assunto da foto.",
      },
    ],
    modalidade: "no-seu-local",
    porque:
      "É a forma mais prática: a moto não precisa de transporte e a loja continua funcionando.",
    faq: [
      {
        q: "Que espaço é necessário?",
        a: "O suficiente para circular em volta da moto com a câmera e a luz. Envie fotos do local e avaliamos antes de marcar.",
      },
      {
        q: "A moto precisa estar limpa?",
        a: "Sim. Lavagem e polimento antes da sessão fazem grande diferença, porque a luz evidencia sujeira e riscos.",
      },
      {
        q: "Fotografam peças e acessórios também?",
        a: "Sim. Capacetes, escapamentos e acessórios podem ser feitos na mesma visita ou enviados para nós.",
      },
      {
        q: "Dá para fazer em estúdio?",
        a: "Dá, desde que o estúdio alugado tenha acesso para a moto. Pesquisamos a opção e incluímos a locação no orçamento.",
      },
    ],
    relacionados: ["fotografia-publicitaria-de-produtos", "fotografo-still", "fotografo-de-produtos-para-site"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
