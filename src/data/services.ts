import motosImg from "@/assets/specialty-motos.webp";
import motosDetailImg from "@/assets/specialty-motos-detail.webp";
import foodImg from "@/assets/specialty-food.webp";
import foodDetailImg from "@/assets/specialty-food-detail.webp";
import ecommerceImg from "@/assets/specialty-ecommerce.webp";
import ecommerceDetailImg from "@/assets/specialty-ecommerce-detail.webp";
import productsImg from "@/assets/specialty-products.webp";
import productsDetailImg from "@/assets/specialty-products-detail.webp";
import jewelryImg from "@/assets/specialty-jewelry.webp";
import jewelryDetailImg from "@/assets/specialty-jewelry-detail.webp";
import stillImg from "@/assets/specialty-still.webp";
import stillDetailImg from "@/assets/specialty-still-detail.webp";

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
  detailImage: string;
  detailImageAlt: string;
  /** Parágrafos descritivos exibidos após o hero (SEO + venda) */
  intro: string[];
  /** Logística de atendimento: deslocamento, envio por correio/transportadora etc. */
  logistics: { title: string; description: string };
  /** Tratamento / pós-produção em destaque */
  retouching: { title: string; description: string };
  /** Devolução / reenvio de produtos */
  returnPolicy?: { title: string; description: string };
  /** Para quem é esse serviço */
  idealFor: string[];
  /** Direitos de uso / licenciamento */
  usageRights: string;
  /** Tempo médio de produção e formatos entregues */
  turnaround: string;
  deliverables: string[];
  process: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "fotografo-de-motos",
    image: motosImg,
    imageAlt: "Motocicleta fotografada em estúdio com iluminação controlada",
    detailImage: motosDetailImg,
    detailImageAlt: "Detalhe macro do motor e escapamento da motocicleta sob iluminação dirigida",
    name: "Fotógrafo de Motos",
    shortName: "Motocicletas",
    number: "01",
    h1: "Fotógrafo de motos para marcas, revendas e campanhas",
    metaTitle: "Fotógrafo de Motos em São Paulo | Atendimento no Local | Estúdio de Fotografia",
    metaDescription:
      "Fotógrafo profissional de motos em São Paulo. Vamos até a sua revenda, concessionária ou garagem. Imagens para campanhas, e-commerce e catálogos.",
    hero: "Captura de volumes e reflexos metálicos com precisão industrial — para campanhas, revendas e catálogos.",
    intro: [
      "Fotografar motocicletas exige domínio absoluto da luz: superfícies cromadas, pinturas metálicas, vidros e plásticos texturizados refletem o ambiente inteiro. No nosso estúdio controlamos cada reflexo com bandeiras, polarizadores e mapas de luz construídos sob medida para cada peça.",
      "Atendemos revendas, concessionárias, marcas de acessórios, oficinas customizadoras e campanhas publicitárias. As imagens são produzidas para uso em e-commerce, catálogos impressos, mídia paga (Meta, Google e YouTube), out-of-home e materiais institucionais.",
    ],
    logistics: {
      title: "Vamos até você",
      description:
        "Para motocicletas, deslocamos nossa equipe e estúdio móvel até a sua revenda, concessionária, garagem ou locação escolhida em toda a Grande São Paulo. Levamos iluminação, fundos infinitos portáteis, gerador quando necessário e toda a estrutura de captura. Também recebemos motos no nosso estúdio, com acesso facilitado para carga e descarga.",
    },
    retouching: {
      title: "Tratamento de imagem incluído",
      description:
        "Todas as imagens passam por pós-produção dedicada: limpeza de fundo, remoção de poeira e arranhões superficiais, recomposição de reflexos, ajuste de cromia para fidelidade à pintura original e padronização de exposição entre as fotos da série.",
    },
    idealFor: [
      "Revendas e concessionárias de motos",
      "Marcas de acessórios, capacetes e equipamentos",
      "Oficinas de customização e restauração",
      "Agências de publicidade e produtoras",
    ],
    usageRights:
      "Licença de uso inclusa para mídia digital própria (site, e-commerce e redes sociais). Mídia paga, OOH e licenciamento estendido são cotados conforme o plano de veiculação.",
    turnaround:
      "Entrega em 5 a 10 dias úteis após a captura. Arquivos finalizados em JPG (alta resolução) e WebP otimizado para web.",
    deliverables: [
      "Imagens em fundo controlado (branco, cinza ou ambientado)",
      "Detalhes técnicos (motor, escapamento, painéis, rodas)",
      "Versões em 3/4, lateral, frontal e traseira padronizadas",
      "Arquivos otimizados para web (WebP) e impressão (TIFF/JPG alta)",
    ],
    process: [
      { title: "Briefing técnico", description: "Alinhamento de ângulos, ambientação, referências visuais e canais de uso." },
      { title: "Pré-produção", description: "Montagem de set, calibração de luz, limpeza e preparação da moto." },
      { title: "Captura", description: "Sessão fotográfica em médio formato com foco empilhado quando necessário." },
      { title: "Pós-produção", description: "Tratamento de reflexos, limpeza de fundo, ajuste de cor e versionamento." },
    ],
    faq: [
      {
        question: "Vocês vão até a minha revenda fotografar as motos?",
        answer:
          "Sim. Levamos toda a estrutura de iluminação e fundos até a sua revenda, concessionária ou garagem em São Paulo e região metropolitana. Para outras cidades, cotamos o deslocamento.",
      },
      {
        question: "Vocês fotografam motos no próprio estúdio?",
        answer:
          "Sim. Nosso estúdio em São Paulo é dimensionado para receber motocicletas de qualquer porte, com acesso facilitado e infraestrutura completa de iluminação.",
      },
      {
        question: "Quantas motos conseguem ser fotografadas por dia?",
        answer:
          "Em média, 4 a 8 motos por diária em padrão e-commerce (múltiplos ângulos). Para imagens publicitárias com direção de arte, o ritmo é de 1 a 2 motos por dia.",
      },
      {
        question: "As imagens passam por tratamento?",
        answer:
          "Sim. Todo o material entregue passa por pós-produção profissional, incluindo limpeza de fundo, ajuste de cor, remoção de poeira e padronização entre as fotos.",
      },
    ],
  },
  {
    slug: "fotografo-de-comida",
    image: foodImg,
    imageAlt: "Prato gourmet fotografado em estúdio para campanha",
    detailImage: foodDetailImg,
    detailImageAlt: "Composição de ingredientes frescos ao redor de prato finalizado em vista superior",
    name: "Fotógrafo de Comida",
    shortName: "Gastronomia",
    number: "02",
    h1: "Fotógrafo de comida e gastronomia para restaurantes e marcas",
    metaTitle: "Fotógrafo de Comida em São Paulo | Restaurantes e Delivery | Estúdio de Fotografia",
    metaDescription:
      "Fotografia gastronômica profissional em São Paulo. Atendimento no seu restaurante ou em estúdio. Imagens para cardápio, delivery, embalagem e campanhas.",
    hero: "Texturas e cores naturais sob iluminação suave e direcional — para restaurantes, marcas e publicações.",
    intro: [
      "Comida boa pede luz honesta. Nosso trabalho parte da realidade do prato — sem sprays, vernizes ou truques que distorcem o produto — e usa iluminação direcional para revelar textura, vapor, brilho de gordura e cor real dos ingredientes.",
      "Produzimos imagens para cardápios físicos e digitais, aplicativos de delivery (iFood, Rappi, Uber Eats), embalagens, redes sociais e campanhas de marca. Trabalhamos com restaurantes, indústrias de alimentos, agências e marcas D2C.",
    ],
    logistics: {
      title: "No seu restaurante ou no nosso estúdio",
      description:
        "Para cardápios completos e operações de delivery, vamos até o seu restaurante e montamos um set de captura na cozinha ou em uma sala disponível — o chef prepara, a gente fotografa em sequência. Para campanhas publicitárias e embalagens, recebemos os ingredientes no estúdio e trabalhamos com food stylist parceiro.",
    },
    retouching: {
      title: "Tratamento fiel ao produto",
      description:
        "Cada imagem passa por pós-produção com ajuste de cor calibrado, limpeza de migalhas e gotas indesejadas, realce de textura e padronização entre os pratos. Mantemos a fidelidade ao que será servido ao cliente final — proteção contra reclamações de propaganda enganosa.",
    },
    idealFor: [
      "Restaurantes, bistrôs e cafeterias",
      "Marcas de alimentos e bebidas (embalagem e campanha)",
      "Operações de delivery e dark kitchens",
      "Agências, produtoras e revistas gastronômicas",
    ],
    usageRights:
      "Uso liberado para canais digitais próprios e cardápios. Mídia paga, embalagem e licenciamento para terceiros (iFood, Rappi etc.) cotados em contrato.",
    turnaround:
      "Entrega em 7 a 12 dias úteis após a captura. Formatos sociais (1:1, 4:5, 9:16) inclusos quando solicitados no briefing.",
    deliverables: [
      "Imagens para cardápio digital e impresso",
      "Conteúdo para delivery e marketplaces (iFood, Rappi, Uber Eats)",
      "Still de embalagens e produtos finais",
      "Versões em formatos sociais (1:1, 4:5, 9:16)",
    ],
    process: [
      { title: "Curadoria do menu", description: "Seleção dos pratos prioritários e definição de estilo visual." },
      { title: "Food styling", description: "Trabalho conjunto com chef ou stylist para acabamento visual." },
      { title: "Captura", description: "Iluminação direcional para destacar texturas e cores reais." },
      { title: "Pós-produção", description: "Tratamento de cor fiel ao produto, sem distorções." },
    ],
    faq: [
      {
        question: "Vocês vão até o restaurante?",
        answer:
          "Sim. Para cardápios completos atendemos no próprio restaurante em São Paulo e região, montando set de captura na cozinha ou em sala disponível.",
      },
      {
        question: "Vocês trabalham com food stylist?",
        answer:
          "Sim. Temos parceria com food stylists profissionais ou trabalhamos diretamente com o chef do restaurante, conforme o projeto.",
      },
      {
        question: "Quantos pratos cabem em uma diária?",
        answer:
          "Em média, fotografamos de 8 a 15 pratos por diária, dependendo da complexidade da composição e do nível de styling.",
      },
      {
        question: "As imagens passam por tratamento?",
        answer:
          "Sim. Todas as imagens recebem pós-produção: ajuste de cor calibrado, limpeza de detalhes indesejados e padronização. Mantemos sempre fidelidade ao prato real.",
      },
    ],
  },
  {
    slug: "fotografo-de-produtos-para-site",
    image: ecommerceImg,
    imageAlt: "Produto fotografado em fundo branco para e-commerce",
    detailImage: ecommerceDetailImg,
    detailImageAlt: "Grade de embalagens de produtos fotografadas em fundo branco padronizado",
    name: "Fotógrafo de Produtos para Site",
    shortName: "E-commerce",
    number: "03",
    h1: "Fotógrafo de produtos para site e e-commerce",
    metaTitle: "Fotógrafo de Produtos para Site e E-commerce | Envie por Correio | Estúdio de Fotografia",
    metaDescription:
      "Fotografia padronizada para e-commerce, marketplaces e catálogos. Envie os produtos por correio ou transportadora — reenviamos após a sessão.",
    hero: "Produção em escala com padronização rigorosa para e-commerces, marketplaces e catálogos digitais.",
    intro: [
      "Imagem padronizada vende mais. Trabalhamos com fluxo industrial: grid de ângulos pré-definido, iluminação fixa calibrada e pós-produção em lote — garantindo consistência visual em catálogos com dezenas ou centenas de SKUs.",
      "Atendemos lojas Shopify, VTEX, Tray, Nuvemshop, Magento, sellers de marketplaces (Mercado Livre, Amazon, Magalu, Shopee) e marcas que precisam alimentar múltiplos canais com o mesmo padrão visual.",
    ],
    logistics: {
      title: "Envie por correio ou transportadora",
      description:
        "Para produtos pequenos e médios, você envia os itens para o nosso estúdio em São Paulo pelos Correios, transportadora de sua preferência ou motoboy. Confirmamos o recebimento, agendamos a sessão e mantemos os produtos em local seguro durante todo o processo.",
    },
    retouching: {
      title: "Recorte e tratamento padronizados",
      description:
        "Todas as imagens passam por recorte profissional, ajuste de cor, remoção de poeira, padronização de fundo e exportação em múltiplos formatos (JPG, PNG transparente, WebP). Padrão pronto para upload em qualquer plataforma de e-commerce.",
    },
    returnPolicy: {
      title: "Reenvio dos produtos",
      description:
        "Após a sessão, reembalamos cuidadosamente e reenviamos os produtos para o endereço de sua preferência via Correios ou transportadora. O frete de retorno pode ser pago por você ou incluso no orçamento — combinamos antes da produção.",
    },
    idealFor: [
      "Lojas próprias (Shopify, VTEX, Nuvemshop, Tray)",
      "Sellers de marketplaces (Mercado Livre, Amazon, Magalu, Shopee)",
      "Marcas D2C com catálogo amplo",
      "Distribuidores que alimentam revendas",
    ],
    usageRights:
      "Licença ampla de uso para qualquer canal digital próprio e marketplaces. Sem custo adicional para republicação em diferentes plataformas.",
    turnaround:
      "Entrega em 7 a 15 dias úteis após a captura, dependendo do volume. Arquivos organizados por SKU em pastas prontas para upload.",
    deliverables: [
      "Fundo branco recortado (PNG transparente)",
      "Imagens ambientadas com proposta de uso",
      "Detalhes técnicos, zoom e composição com escala",
      "Pacote otimizado para web (WebP/AVIF) e alta resolução (JPG)",
    ],
    process: [
      { title: "Recebimento", description: "Você envia os produtos por correio ou transportadora; confirmamos o recebimento." },
      { title: "Padronização", description: "Definição de grid, ângulos e escalas para toda a coleção." },
      { title: "Captura em lote", description: "Operação em estúdio com fluxo otimizado para alto volume." },
      { title: "Tratamento", description: "Recorte, ajuste de cor e exportação em múltiplos formatos." },
      { title: "Entrega e reenvio", description: "Arquivos por SKU prontos para upload e produtos reenviados ao remetente." },
    ],
    faq: [
      {
        question: "Posso enviar os produtos pelos Correios?",
        answer:
          "Sim. Você pode enviar pelos Correios, transportadora ou motoboy. Confirmamos o recebimento e mantemos os itens em local seguro até o reenvio.",
      },
      {
        question: "Vocês devolvem os produtos depois?",
        answer:
          "Sim. Após a sessão reembalamos com cuidado e reenviamos via Correios ou transportadora para o endereço que você indicar. O frete de retorno pode ser pago por você ou incluído no orçamento.",
      },
      {
        question: "Vocês entregam imagens já recortadas?",
        answer:
          "Sim. Entregamos PNG com fundo transparente e/ou JPG/WebP em fundo branco padronizado, prontos para upload.",
      },
      {
        question: "Qual o prazo médio de entrega?",
        answer:
          "Entre 7 e 15 dias úteis após a captura, dependendo do volume e do tipo de tratamento solicitado.",
      },
      {
        question: "As imagens passam por tratamento profissional?",
        answer:
          "Sim. Todas as imagens passam por recorte, ajuste de cor, limpeza de poeira e padronização de fundo antes da entrega.",
      },
    ],
  },
  {
    slug: "fotografo-de-produtos",
    image: productsImg,
    imageAlt: "Produto fotografado em estúdio com luz dirigida",
    detailImage: productsDetailImg,
    detailImageAlt: "Frasco de cosmético sobre pedestal escultural com iluminação publicitária",
    name: "Fotógrafo de Produtos",
    shortName: "Produtos",
    number: "04",
    h1: "Fotógrafo de produtos para marcas e campanhas publicitárias",
    metaTitle: "Fotógrafo de Produtos em São Paulo | Campanhas e Embalagens | Estúdio de Fotografia",
    metaDescription:
      "Fotografia publicitária de produtos com direção de arte e iluminação editorial. Envio por correio aceito. Para campanhas, embalagens e mídia paga.",
    hero: "Direção de arte e iluminação editorial para colocar o produto como protagonista da comunicação.",
    intro: [
      "Fotografia publicitária de produto não é apenas registrar — é construir narrativa visual. Trabalhamos com direção de arte, set design e iluminação cinematográfica para transformar produtos em imagens icônicas, capazes de sustentar uma campanha do KV à mídia paga.",
      "Atendemos marcas de beleza, cosmética, perfumaria, bebidas, eletrônicos, moda, papelaria, casa e lifestyle. Produzimos para agências, departamentos de marketing internos e marcas D2C que precisam de imagem com nível de campanha.",
    ],
    logistics: {
      title: "Envio por correio ou produção no local",
      description:
        "Produtos pequenos e médios podem ser enviados por Correios, transportadora ou motoboy para o nosso estúdio em São Paulo. Para produções com cenário grande, equipe de modelos, ou produtos volumosos, podemos montar set em locação ou no seu showroom.",
    },
    retouching: {
      title: "Tratamento publicitário de alto padrão",
      description:
        "Pós-produção avançada inclusa: composição digital, retoque de detalhes, calibração de cor referenciada em Pantone quando solicitado, frequency separation para texturas, limpeza completa e versionamento para múltiplos formatos (KV, social, OOH, embalagem).",
    },
    returnPolicy: {
      title: "Reenvio com segurança",
      description:
        "Os produtos enviados são manuseados com luvas, mantidos em local seguro durante a produção e reembalados profissionalmente para reenvio via Correios ou transportadora ao endereço indicado por você.",
    },
    idealFor: [
      "Marcas de beleza, cosmética e perfumaria",
      "Bebidas, alimentos premium e bens de consumo",
      "Eletrônicos, gadgets e produtos de tecnologia",
      "Agências de publicidade e produtoras",
    ],
    usageRights:
      "Licenciamento definido em contrato conforme canal (digital próprio, mídia paga, OOH, ponto de venda) e período de veiculação. Cotamos pacotes de licença ampla ou restrita.",
    turnaround:
      "Entrega em 10 a 20 dias úteis após a captura, dependendo do volume de retoque. Provas de pós-produção enviadas para aprovação antes da entrega final.",
    deliverables: [
      "Imagens para campanhas e mídia paga",
      "Still e ambientadas com direção de arte",
      "Imagens para embalagem e Key Visual (KV)",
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
        question: "Posso enviar os produtos por correio ou transportadora?",
        answer:
          "Sim. Aceitamos envios por Correios, transportadora e motoboy. Confirmamos recebimento e armazenamos com segurança durante toda a produção.",
      },
      {
        question: "Vocês reenviam os produtos depois da sessão?",
        answer:
          "Sim. Reembalamos com cuidado e reenviamos ao endereço que você indicar. O frete de retorno entra no orçamento ou é pago por você, conforme acordado.",
      },
      {
        question: "Vocês oferecem direção de arte?",
        answer:
          "Sim. Trabalhamos do conceito à imagem final, incluindo moodboard, set design e tratamento de pós-produção.",
      },
      {
        question: "É possível usar as imagens em mídia paga?",
        answer:
          "Sim. As licenças de uso são definidas em contrato conforme o canal de veiculação e o período de uso.",
      },
      {
        question: "As imagens passam por tratamento profissional?",
        answer:
          "Sim. Todas as imagens recebem pós-produção publicitária de alto padrão, com retoque, calibração de cor e composição quando necessário.",
      },
    ],
  },
  {
    slug: "fotografo-de-joias",
    image: jewelryImg,
    imageAlt: "Joia fotografada em macro com brilho controlado",
    detailImage: jewelryDetailImg,
    detailImageAlt: "Macro de anel de diamante com cravação em destaque sobre veludo escuro",
    name: "Fotógrafo de Joias",
    shortName: "Joalheria",
    number: "05",
    h1: "Fotógrafo de joias e relógios com macro de alta precisão",
    metaTitle: "Fotógrafo de Joias e Relógios em São Paulo | Estúdio Móvel | Estúdio de Fotografia",
    metaDescription:
      "Macro fotografia de joias, relógios e acessórios de luxo. Atendimento na sua empresa para peças de alto valor. Foco empilhado e fidelidade de cor.",
    hero: "Macro fotografia com foco empilhado para máxima nitidez em metais, gemas e detalhes preciosos.",
    intro: [
      "Joias e relógios exigem precisão milimétrica. Trabalhamos com lentes macro especializadas, focus stacking (foco empilhado) e iluminação polarizada para revelar a perfeição da cravação, o brilho das gemas e a textura dos metais — sem perder fidelidade de cor.",
      "Atendemos joalherias, marcas de relógios, designers autorais, leiloeiras e e-commerces de joias. As imagens são entregues prontas para catálogo digital, certificados, e-commerce, vitrine impressa e campanhas.",
    ],
    logistics: {
      title: "Atendimento na sua joalheria",
      description:
        "Para peças de alto valor que não podem ser deslocadas, levamos nosso estúdio móvel completo até a sua joalheria, atelier ou cofre. Para peças que podem ser transportadas, recebemos no estúdio com protocolo de segurança e seguro de responsabilidade civil.",
    },
    retouching: {
      title: "Tratamento com fidelidade absoluta",
      description:
        "Pós-produção especializada em joalheria: limpeza de poeira microscópica, recomposição de brilhos, ajuste de cor calibrado para fidelidade de metais e gemas (ouro amarelo, rosé, branco; diamantes, esmeraldas, safiras) e padronização entre as peças da coleção.",
    },
    returnPolicy: {
      title: "Segurança e devolução",
      description:
        "Todas as peças recebidas no estúdio são registradas, fotografadas no recebimento, armazenadas em local seguro e devolvidas com protocolo formal. Trabalhamos com seguro de responsabilidade para peças de alto valor.",
    },
    idealFor: [
      "Joalherias e marcas de relógios",
      "Designers de joias autorais",
      "Leiloeiras e galerias",
      "E-commerces e marketplaces de luxo",
    ],
    usageRights:
      "Uso liberado para canais digitais próprios e materiais impressos da marca. Licenças estendidas e exclusividade temporal sob cotação.",
    turnaround:
      "Entrega em 7 a 14 dias úteis após a captura. Macro com focus stacking pode levar mais tempo conforme o volume.",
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
          "Sim. Para peças de alto valor que não podem ser deslocadas, levamos estúdio móvel completo até a sua joalheria ou cofre.",
      },
      {
        question: "Como funciona o envio de peças para o estúdio?",
        answer:
          "Para peças que podem ser transportadas, combinamos o melhor método de envio (transportadora segurada, motoboy ou entrega pessoal) e formalizamos um protocolo de recebimento e devolução.",
      },
      {
        question: "Trabalham com peças de alto valor?",
        answer:
          "Sim. Temos protocolo de segurança e seguro de responsabilidade civil para peças de alto valor agregado.",
      },
      {
        question: "As imagens passam por tratamento?",
        answer:
          "Sim. Toda imagem passa por pós-produção especializada: limpeza de poeira microscópica, recomposição de brilhos e calibração precisa de cor para metais e gemas.",
      },
    ],
  },
  {
    slug: "fotografo-still",
    image: stillImg,
    imageAlt: "Still de produto em estúdio com composição editorial",
    detailImage: stillDetailImg,
    detailImageAlt: "Still life com frasco de perfume, mármore e linho sob luz natural",
    name: "Fotógrafo Still",
    shortName: "Still Life",
    number: "06",
    h1: "Fotógrafo still para campanhas editoriais e publicidade",
    metaTitle: "Fotógrafo Still em São Paulo | Editorial e Publicidade | Estúdio de Fotografia",
    metaDescription:
      "Still life conceitual com direção de arte e iluminação cinematográfica. Envio de produtos aceito. Para campanhas, editoriais, embalagens e branding.",
    hero: "Still life conceitual com direção de arte cinematográfica — para campanhas, editoriais e branding.",
    intro: [
      "Still life é a arte de fazer o objeto contar uma história sozinho. Trabalhamos com construção de set, materiais sensoriais (mármore, linho, vidro, água, fumaça), iluminação cinematográfica e composição editorial para gerar imagens com peso de capa de revista.",
      "Atendemos marcas premium, agências de publicidade, revistas, produtoras e diretores de arte que precisam de imagem com identidade autoral — para campanhas integradas, editoriais de moda e beleza, packaging e branding.",
    ],
    logistics: {
      title: "Recebemos os produtos no estúdio",
      description:
        "Os produtos podem ser enviados por Correios, transportadora, motoboy ou entregues pessoalmente. Nosso estúdio em São Paulo recebe, armazena com segurança e devolve os itens após a sessão.",
    },
    retouching: {
      title: "Pós-produção editorial",
      description:
        "Tratamento de alto padrão: composição digital, retoque de pele e materiais, limpeza completa, ajuste de cor cinematográfico e versionamento para múltiplos formatos (capa, página dupla, mídia digital, OOH).",
    },
    returnPolicy: {
      title: "Reenvio dos produtos",
      description:
        "Após a produção, reembalamos cuidadosamente os produtos e reenviamos via transportadora ou Correios para o endereço indicado por você.",
    },
    idealFor: [
      "Marcas premium de beleza, moda e lifestyle",
      "Agências de publicidade e produtoras",
      "Revistas e veículos editoriais",
      "Diretores de arte independentes",
    ],
    usageRights:
      "Licenciamento por canal e período definido em contrato. Trabalhamos com pacotes integrados de campanha (KV + social + OOH).",
    turnaround:
      "Entrega em 10 a 25 dias úteis após a captura, dependendo do volume de pós-produção. Provas enviadas para aprovação antes da entrega final.",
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
        question: "Posso enviar os produtos por correio?",
        answer:
          "Sim. Aceitamos envio por Correios, transportadora e motoboy. Confirmamos o recebimento e reenviamos após a sessão.",
      },
      {
        question: "Trabalham com agências de publicidade?",
        answer:
          "Sim. Temos experiência com grandes agências em todo o ciclo de produção: do moodboard à entrega final.",
      },
      {
        question: "As imagens passam por tratamento?",
        answer:
          "Sim. Todo material passa por pós-produção editorial de alto padrão, com retoque, composição digital e ajuste de cor cinematográfico.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
