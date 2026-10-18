import { StudioFigure } from "@/components/studio-figure";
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
          "Estúdio de fotografia de produtos em São Paulo. Motos, gastronomia, joias, still e e-commerce com precisão técnica e iluminação editorial.",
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
              alt="Relógio de luxo fotografado com iluminação cinematográfica no estúdio Isaques"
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
              <p>Desde que me lembro, a fotografia sempre foi a minha vida. Experimentei muitos caminhos até entender que a fotografia de produtos é a mais honesta e franca de todas.</p>
              <p>Precisão técnica, fidelidade cromática e controle absoluto de reflexos — de metais automotivos à alta joalheria, gastronomia e e-commerce.</p>
            </div>
            <div className="editorial-collage">
              <StudioFigure ratio="square" src={specMotos} alt="Motocicleta em produção fotográfica com iluminação controlada" width={800} height={800} loading="lazy" />
              <StudioFigure ratio="square" src={specStill} alt="Composição de produtos em still life com luz dirigida" width={800} height={800} loading="lazy" />
              <StudioFigure ratio="square" src={specEcom} alt="Produtos fotografados para e-commerce" width={800} height={800} loading="lazy" />
            </div>
          </div>
          <p className="editorial-serif-link">
            <Link to="/sobre">Meu objetivo é capturar a essência da sua marca, seu caráter, sua história</Link>
          </p>
          <div className="editorial-collage editorial-collage-wide">
            <StudioFigure ratio="portrait" src={specFood} alt="Fotografia gastronômica com luz editorial" width={800} height={1000} loading="lazy" />
            <StudioFigure ratio="portrait" src={specProducts} alt="Fotografia publicitária de produto com destaque para texturas" width={800} height={1000} loading="lazy" />
            <div className="editorial-about-text">
              <p>Minhas fotografias são espontâneas, mas elegantes e sofisticadas. Quero registrar imagens realmente estilosas e naturais dos seus produtos.</p>
              <p>Espero trabalhar com você.<br />Atenciosamente,<br />Isaques</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Portfólio: cartões com painel branco sobre a foto */}
      <section aria-labelledby="portfolio-title" className="editorial-block">
        <Container>
          <h2 id="portfolio-title" className="editorial-serif-title">PORTFÓLIO</h2>
          <div className="editorial-portfolio-intro">
            <p>A melhor coisa que você pode fazer para se preparar para um ensaio é não se preparar. Permita-se ser você mesmo diante da câmera.</p>
            <p>Se você me permitir considerar, eu mostro a beleza e a singularidade do seu produto.</p>
          </div>
          <p className="editorial-serif-link"><Link to="/servicos">É tudo sobre inspiração</Link></p>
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
