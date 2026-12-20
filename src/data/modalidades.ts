import type { Faq } from "./services";
import type { IlustraId } from "./ilustracoes";

export type ModalidadeSlug = "envie-seu-produto" | "no-seu-local" | "acompanhe-no-estudio";

export interface Modalidade {
  slug: ModalidadeSlug;
  nome: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  resumo: string;
  cor: "bordo" | "marinho" | "areia";
  imagem: IlustraId;
  texto: string[];
  indicado: string[];
  passos: { t: string; d: string }[];
  custos: string;
  faq: Faq[];
}

export const modalidades: Modalidade[] = [
  {
    slug: "envie-seu-produto",
    nome: "Envie seu produto",
    h1: "Envie seu produto e receba as fotos prontas",
    metaTitle: "Envie seu Produto para Fotografar | São Paulo",
    metaDescription:
      "Envie seus produtos por correio, transportadora ou motoboy. Fotografamos, você aprova as imagens à distância e combinamos a devolução. Veja como funciona.",
    resumo: "Você manda as peças, nós fotografamos e você aprova tudo à distância.",
    cor: "bordo",
    imagem: "envio",
    texto: [
      "É a opção para quem não quer parar o dia para acompanhar uma sessão. Também funciona para marcas de fora de São Paulo, já que todo o processo acontece à distância.",
      "Antes do envio, alinhamos quantidade, ângulos, fundo e uso das imagens. O endereço de recebimento é informado nessa conversa. Não envie nada antes de combinar, para garantirmos que haverá alguém esperando a entrega.",
    ],
    indicado: [
      "Itens pequenos e médios",
      "Catálogos e reposição de loja virtual",
      "Marcas de outras cidades",
      "Quem já sabe o padrão de foto que quer",
    ],
    passos: [
      {
        t: "Combine o briefing",
        d: "Diga quais são os produtos, quantas fotos precisa e onde vai usá-las.",
      },
      { t: "Embale e envie", d: "Proteja bem as peças e inclua uma lista do que está na caixa." },
      { t: "Fotografamos", d: "Conferimos o que chegou e produzimos conforme o combinado." },
      { t: "Você aprova", d: "Recebe as imagens para avaliar e aponta os ajustes." },
      {
        t: "Finalizamos e devolvemos",
        d: "Com as fotos aprovadas, entregamos os arquivos e combinamos a devolução das peças.",
      },
    ],
    custos: "O frete de ida e de volta é combinado antes do envio e aparece separado no orçamento.",
    faq: [
      {
        q: "Para onde envio os produtos?",
        a: "O endereço é informado depois de combinarmos o trabalho. Assim você tem uma data de recebimento confirmada.",
      },
      {
        q: "Moro fora de São Paulo. Posso enviar?",
        a: "Pode. A aprovação é feita à distância, então a sua cidade não muda o processo, apenas o frete.",
      },
      {
        q: "Vocês devolvem os produtos?",
        a: "Sim. A forma de devolução e quem paga o frete ficam definidos antes do envio.",
      },
      {
        q: "E se eu não gostar de uma foto?",
        a: "Você avalia as imagens antes da finalização e indica os ajustes dentro do que foi combinado no briefing.",
      },
    ],
  },
  {
    slug: "no-seu-local",
    nome: "No seu endereço",
    h1: "Fotografia de produtos na sua empresa, loja ou casa",
    metaTitle: "Fotógrafo de Produtos no seu Endereço em São Paulo",
    metaDescription:
      "Levamos câmera, luz e fundo até a sua loja, escritório, estoque ou casa, em todas as regiões de São Paulo. Veja quando vale a pena e peça orçamento.",
    resumo: "Levamos a estrutura até a sua loja, escritório, estoque ou casa.",
    cor: "marinho",
    imagem: "visita",
    texto: [
      "Nem todo produto deve viajar. Peças grandes, frágeis, de muito valor ou em grande quantidade são mais bem fotografadas onde já estão. E comida precisa sair da cozinha direto para a foto.",
      "Antes da visita pedimos algumas imagens do espaço. Com elas definimos onde montar a luz e o fundo, o que precisa ser afastado e quanto tempo reservar.",
    ],
    indicado: [
      "Restaurantes e cozinhas",
      "Joias e peças de valor",
      "Motos, móveis e itens pesados",
      "Estoques com muitos itens",
    ],
    passos: [
      {
        t: "Mostre o espaço",
        d: "Envie fotos do local e informe o bairro e se há estacionamento ou elevador.",
      },
      {
        t: "Planejamos a visita",
        d: "Combinamos lista de produtos, ordem e horário que menos atrapalha sua rotina.",
      },
      {
        t: "Montamos a estrutura",
        d: "Levamos câmera, luz e fundo. Você cede o espaço e um ponto de energia.",
      },
      {
        t: "Fotografamos com você",
        d: "Você acompanha e valida o padrão logo nas primeiras fotos.",
      },
      {
        t: "Tratamos e entregamos",
        d: "As imagens passam por tratamento e pela sua aprovação final.",
      },
    ],
    custos:
      "O deslocamento depende do bairro e do volume de equipamento. O valor aparece no orçamento antes de você fechar.",
    faq: [
      {
        q: "Quanto espaço é preciso?",
        a: "Para itens de mesa, um canto livre de uma sala costuma bastar. Para peças grandes avaliamos pelas fotos do local.",
      },
      {
        q: "Atendem todos os bairros de São Paulo?",
        a: "Sim, as cinco regiões da cidade: Centro e zonas Leste, Oeste, Sul e Norte. Para cidades vizinhas, consulte.",
      },
      {
        q: "Vocês atendem em residência?",
        a: "Sim. Muitas marcas começam em casa. Só precisamos de espaço para montar a luz e de alguém para nos receber.",
      },
      {
        q: "A loja precisa fechar?",
        a: "Em geral, não. Escolhemos um canto e um horário de menor movimento.",
      },
    ],
  },
  {
    slug: "acompanhe-no-estudio",
    nome: "Acompanhe no estúdio",
    h1: "Acompanhe a sessão em um estúdio alugado",
    metaTitle: "Sessão de Fotos de Produto em Estúdio | São Paulo",
    metaDescription:
      "Quer estar presente na sessão? Pesquisamos um estúdio para locação em São Paulo, cuidamos da fotografia e você acompanha e aprova na hora.",
    resumo: "Você participa da sessão em um espaço escolhido para o seu projeto.",
    cor: "areia",
    imagem: "estudio",
    texto: [
      "Para quem quer decidir junto, reservamos um estúdio de locação. Não temos um estúdio fixo, e isso tem uma vantagem: escolhemos o espaço pelo tamanho do produto, pelo tipo de fundo e pela região que for melhor para você.",
      "A locação é um custo à parte, informado com antecedência. Com as opções em mãos, você escolhe o equilíbrio entre estrutura, localização e valor.",
    ],
    indicado: [
      "Campanhas e lançamentos",
      "Marcas com várias pessoas na aprovação",
      "Cenários maiores",
      "Quem quer dirigir a sessão",
    ],
    passos: [
      { t: "Conte a ideia", d: "Produtos, referências, data desejada e região preferida." },
      {
        t: "Buscamos o estúdio",
        d: "Consultamos espaços compatíveis e apresentamos disponibilidade e valor.",
      },
      {
        t: "Você aprova o orçamento",
        d: "Fotografia e locação aparecem separadas, para você saber o que está pagando.",
      },
      {
        t: "Sessão com você",
        d: "Acompanhe a montagem, veja as fotos na hora e decida os caminhos.",
      },
      {
        t: "Seleção e entrega",
        d: "Você escolhe as imagens, nós tratamos e entregamos os arquivos finais.",
      },
    ],
    custos:
      "O valor da locação varia com o espaço, o número de horas e a estrutura. Ele é apresentado antes da reserva.",
    faq: [
      {
        q: "Vocês têm estúdio próprio?",
        a: "Não trabalhamos com um estúdio fixo aberto a visitas. Alugamos o espaço adequado a cada projeto.",
      },
      {
        q: "Quem reserva e paga o estúdio?",
        a: "Cuidamos da pesquisa e da reserva. O valor da locação entra no orçamento, separado da fotografia.",
      },
      {
        q: "Posso escolher a região?",
        a: "Pode. Diga onde fica melhor para você e procuramos opções próximas, conforme a disponibilidade.",
      },
      {
        q: "Com quanta antecedência devo marcar?",
        a: "Quanto antes, mais opções de espaço e horário. Fale conosco assim que tiver a data em mente.",
      },
    ],
  },
];

export const getModalidade = (slug: string) => modalidades.find((m) => m.slug === slug);
