import { StudioFigure } from "@/components/studio-figure";
import { EditorialHeading } from "@/components/editorial-heading";
import { Button, Container, Label } from "@/design-system/photoestudio-2b65f8";
import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/data/services";
import { STUDIO } from "@/data/studio";
import heroWatch from "@/assets/hero-watch.webp";
import specMotos from "@/assets/specialty-motos.webp";
import specFood from "@/assets/specialty-food.webp";
import specEcom from "@/assets/specialty-ecommerce.webp";
import specProducts from "@/assets/specialty-products.webp";
import specJewelry from "@/assets/specialty-jewelry.webp";
import specStill from "@/assets/specialty-still.webp";

const portfolioCards = [
  { src: specProducts, title: "produtos que falam", date: "campanha 2026", slug: "fotografo-de-produtos" },
  { src: specJewelry, title: "brilho sob medida", date: "alta joalheria", slug: "fotografo-de-joias" },
  { src: specFood, title: "sabor em cena", date: "gastronomia editorial", slug: "fotografo-de-comida" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { title: "Isaques Estudios | Fotografia de produtos em SP" },
      {
        name: "description",
        content:
          "Fotografia de produtos em São Paulo: motos, comida, joias e e-commerce. Produção em estúdios alugados ou com envio de produtos. Solicite orçamento.",
      },
      { property: "og:title", content: `${STUDIO.name} | Fotografia profissional de produtos` },
      {
        property: "og:description",
        content: "Estúdio de fotografia de produtos em São Paulo: motos, comida, joias, still e e-commerce.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="editorial-home">
      <span className="editorial-ghost editorial-ghost-left" aria-hidden="true">PURIDADE SIMPLES ESTILO BELEZA</span>
      <span className="editorial-ghost editorial-ghost-right" aria-hidden="true">LUZ FORMA TEXTURA MATÉRIA</span>

      {/* Hero dividido em duas fotografias, como na referência */}
      <section aria-labelledby="hero-title" className="editorial-split-hero">
        <div className="editorial-split-grid">
          <div className="editorial-split-panel">
            <StudioFigure ratio="landscape" src={heroWatch}
              alt="Relógio de luxo fotografado pelo Isaques Estúdios com iluminação cinematográfica"
              width={1600} height={1000} loading="eager" fetchPriority="high" decoding="async" />
            <span className="editorial-split-tag">fotografia de produtos<br />Isaques Estúdios</span>
            <Button asChild variant="outline" size="sm" className="editorial-split-cta-left">
              <Link to="/servicos">portfólio →</Link>
            </Button>
          </div>
          <div className="editorial-split-panel">
            <StudioFigure ratio="landscape" src={specJewelry}
              alt="Joia fotografada com controle preciso de brilho e reflexos"
              width={1600} height={1000} loading="eager" decoding="async" />
            <span className="editorial-split-tag editorial-split-tag-right">fotografia<br />atemporal</span>
            <Button asChild variant="outline" size="sm" className="editorial-split-cta-right">
              <Link to="/contato">solicitar orçamento →</Link>
            </Button>
          </div>
          <h1 id="hero-title" className="editorial-split-title">
            <span>FOTOGRAFIA</span>
            <span>DE PRODUTOS</span>
          </h1>
        </div>
      </section>

      {/* Sobre o estúdio: texto + colagem assimétrica */}
      <section aria-labelledby="sobre-title" className="editorial-block">
        <Container>
          <h2 id="sobre-title" className="editorial-serif-title">SOBRE O ESTÚDIO</h2>
          <div className="editorial-about-grid">
            <div className="editorial-about-text">
              <p>Olá, este é o {STUDIO.name}.</p>
              <p>Criamos fotografias de produtos para marcas, lojas e campanhas, com atenção à luz, à cor e aos detalhes que tornam cada peça única.</p>
              <p>Trabalhamos em estúdios alugados, escolhidos conforme as necessidades de cada produção. Assim, o espaço acompanha o projeto — do catálogo de e-commerce à fotografia editorial.</p>
              <p>Também atendemos com envio de produtos: você envia as peças, nós realizamos as fotografias e apresentamos as imagens para sua aprovação antes da finalização do serviço.</p>
            </div>
            <div className="editorial-collage">
              <StudioFigure ratio="square" src={specMotos} alt="Motocicleta em produção fotográfica com iluminação controlada" width={800} height={800} loading="lazy" />
              <StudioFigure ratio="square" src={specStill} alt="Composição de produtos em still life com luz dirigida" width={800} height={800} loading="lazy" />
              <StudioFigure ratio="square" src={specEcom} alt="Produtos fotografados para e-commerce" width={800} height={800} loading="lazy" />
            </div>
          </div>
          <p className="editorial-serif-link">
            <Link to="/sobre">Conheça nosso olhar e a forma como produzimos suas imagens</Link>
          </p>
          <div className="editorial-collage editorial-collage-wide">
            <StudioFigure ratio="portrait" src={specFood} alt="Fotografia gastronômica com luz editorial" width={800} height={1000} loading="lazy" />
            <StudioFigure ratio="portrait" src={specProducts} alt="Fotografia publicitária de produto com destaque para texturas" width={800} height={1000} loading="lazy" />
            <div className="editorial-about-text">
              <p>Uma boa imagem precisa mostrar mais do que a aparência. Valorizamos materiais, texturas e acabamentos para apresentar seu produto com clareza e personalidade.</p>
              <p>Antes de fotografar, alinhamos referências, quantidade de peças, enquadramentos e finalidade das imagens. Você acompanha as escolhas e aprova o resultado.</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="home-services-title" className="editorial-block">
        <Container>
          <EditorialHeading as="h2" id="home-services-title" className="mb-gutter">Fotografia para cada tipo de produto</EditorialHeading>
          <div className="editorial-portfolio-intro mb-gutter">
            <p>Catálogos, lojas virtuais, redes sociais e campanhas pedem imagens com objetivos diferentes. Definimos a iluminação e a composição a partir do seu produto e de onde as fotos serão utilizadas.</p>
            <p>De peças pequenas a motocicletas, cada produção recebe um planejamento próprio. Conheça nossas especialidades e encontre a abordagem adequada à sua marca.</p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter list-none">
            {services.map((service) => (
              <li key={service.slug} className="border-t border-border py-gutter">
                <article className="flex flex-col gap-gutter">
                  <Label>{service.number} / {service.shortName}</Label>
                  <StudioFigure
                    ratio="landscape"
                    src={service.image}
                    alt={service.imageAlt}
                    width={800}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="editorial-heading text-h3">{service.name}</span>
                  <p className="text-small text-muted-foreground">{service.hero}</p>
                  <Link to="/servicos/$slug" params={{ slug: service.slug }} className="text-small text-foreground underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    Conheça a fotografia de {service.shortName.toLowerCase()} →
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="home-production-title" className="editorial-block">
        <Container>
          <EditorialHeading as="h2" id="home-production-title" className="mb-gutter">Você envia. Nós fotografamos. Você aprova.</EditorialHeading>
          <div className="editorial-portfolio-intro mb-gutter">
            <p>Seu produto pode chegar até nós sem que você precise acompanhar presencialmente a sessão. Combinamos os detalhes da produção e o envio antes de receber as peças.</p>
            <p>Quando o projeto exige uma sessão em estúdio, trabalhamos em espaços alugados adequados à produção. O local e a estrutura são definidos durante o planejamento.</p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-gutter list-none">
            <li className="border-t border-border py-gutter">
              <Label>01 / Planejamento</Label>
              <EditorialHeading as="h3" size="h3" className="my-gutter">Alinhamos o seu projeto</EditorialHeading>
              <p className="text-small text-muted-foreground">Conversamos sobre os produtos, as referências, a quantidade de fotos e os canais de uso. Com esse alinhamento, definimos a produção e combinamos como as peças serão enviadas.</p>
            </li>
            <li className="border-t border-border py-gutter">
              <Label>02 / Produção</Label>
              <EditorialHeading as="h3" size="h3" className="my-gutter">Recebemos e fotografamos</EditorialHeading>
              <p className="text-small text-muted-foreground">Após receber os produtos, realizamos as fotografias conforme o que foi combinado, cuidando da iluminação, dos enquadramentos e da apresentação de cada peça.</p>
            </li>
            <li className="border-t border-border py-gutter">
              <Label>03 / Aprovação</Label>
              <EditorialHeading as="h3" size="h3" className="my-gutter">Você avalia as imagens</EditorialHeading>
              <p className="text-small text-muted-foreground">Apresentamos as fotos para sua avaliação. Antes de concluir o serviço, alinhamos seus comentários e aguardamos sua aprovação das imagens.</p>
            </li>
            <li className="border-t border-border py-gutter">
              <Label>04 / Finalização</Label>
              <EditorialHeading as="h3" size="h3" className="my-gutter">Finalizamos após sua aprovação</EditorialHeading>
              <p className="text-small text-muted-foreground">Com as imagens aprovadas, concluímos o tratamento e preparamos os arquivos finais conforme os formatos e as finalidades definidos para o projeto.</p>
            </li>
          </ol>
          <Button asChild variant="outline" size="sm"><Link to="/contato">Conversar sobre o envio dos meus produtos →</Link></Button>
        </Container>
      </section>

      {/* Portfólio: cartões com painel branco sobre a foto */}
      <section aria-labelledby="portfolio-title" className="editorial-block">
        <Container>
          <h2 id="portfolio-title" className="editorial-serif-title">PORTFÓLIO</h2>
          <div className="editorial-portfolio-intro">
            <p>Luz, composição e acabamento a serviço do produto. Cada imagem busca valorizar o que diferencia sua marca.</p>
            <p>Explore exemplos de fotografia publicitária, joalheria e gastronomia e conheça as possibilidades para sua próxima produção.</p>
          </div>
          <p className="editorial-serif-link"><Link to="/servicos">Explore nossos serviços de fotografia de produtos</Link></p>
          <div className="editorial-portfolio-grid">
            {portfolioCards.map((card) => (
              <article key={card.slug} className="editorial-portfolio-card">
                <Link to="/servicos/$slug" params={{ slug: card.slug }} aria-label={`Conheça ${card.title}`}>
                  <StudioFigure ratio="portrait" src={card.src} alt={`Exemplo de ${card.title} pelo ${STUDIO.name}`} width={800} height={1000} loading="lazy" />
                </Link>
                <div className="editorial-portfolio-panel">
                  <p className="editorial-portfolio-panel-title">{card.title}</p>
                  <Label>{card.date}</Label>
                </div>
              </article>
            ))}
          </div>
          <div className="editorial-portfolio-more">
            <Button asChild variant="outline" size="sm"><Link to="/servicos">Mais fotos →</Link></Button>
          </div>
        </Container>
      </section>

      {/* Encerramento */}
      <section aria-labelledby="cta-title" className="editorial-block">
        <Container>
          <h2 id="cta-title" className="editorial-serif-title">VAMOS CRIAR JUNTOS?</h2>
          <div className="editorial-portfolio-intro">
            <p>Fotografia de produtos com precisão técnica. Da primeira conversa à entrega final, cada detalhe a serviço da sua marca.</p>
            <Button asChild variant="outline" size="lg"><Link to="/contato">Solicitar orçamento →</Link></Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
