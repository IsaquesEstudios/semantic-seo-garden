import { StudioFigure } from "@/components/studio-figure";
import { Button, Container, Heading, Label, Section, SectionHeader, ServiceList } from "@/design-system/photoestudio-2b65f8";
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

const specialtyImages: Record<string, string> = {
  "fotografo-de-motos": specMotos,
  "fotografo-de-comida": specFood,
  "fotografo-de-produtos-para-site": specEcom,
  "fotografo-de-produtos": specProducts,
  "fotografo-de-joias": specJewelry,
  "fotografo-still": specStill,
};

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
      <section aria-labelledby="hero-title" className="editorial-opening dark bg-background text-foreground">
        <div className="editorial-opening-image" aria-hidden="true">
          <StudioFigure ratio="landscape" src={heroWatch}
            alt="Relógio de luxo fotografado com iluminação cinematográfica no estúdio Isaques"
            width={1600} height={1000} loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <Container className="editorial-opening-content px-gutter">
          <p className="editorial-name">Isaques Estúdios</p>
          <div className="editorial-opening-caption">
            <Heading as="h1" size="h3" id="hero-title">Fotografia de produtos em São Paulo</Heading>
            <Label tone="muted">Precisão técnica · Olhar editorial</Label>
          </div>
        </Container>
      </section>

      <Section aria-labelledby="profile-title">
        <Container>
          <Label dot className="mb-gutter">O estúdio</Label>
          <div className="grid grid-cols-12 gap-gutter">
            <Heading as="h2" size="h1" id="profile-title" className="col-span-12 md:col-span-9">
              Precisão técnica.<br />Olhar independente.<br />Imagens com intenção.
            </Heading>
            <div className="hidden md:flex md:col-span-3 flex-col justify-between items-end" aria-hidden="true"><span>+</span><span>+</span><span>+</span></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-gutter">
            <div className="border-t border-border pt-gutter grid grid-cols-12 gap-gutter">
              <Label className="col-span-3">Essência</Label>
              <p className="col-span-9 text-small text-muted-foreground">Imagens de alta performance para marcas que exigem rigor visual. Especializado em superfícies complexas — de metais automotivos à alta joalheria, gastronomia e e-commerce.</p>
            </div>
            <div className="border-t border-border pt-gutter grid grid-cols-12 gap-gutter">
              <Label className="col-span-3">Processo</Label>
              <div className="col-span-9 text-small text-muted-foreground"><p>Fidelidade cromática e controle absoluto de reflexos. Uma metodologia que conecta a visão da marca à imagem final, em mídia digital e impressa.</p><Button asChild variant="link" size="sm"><Link to="/sobre">Conheça nosso estúdio →</Link></Button></div>
            </div>
          </div>
          <div className="border-t border-border pt-gutter mt-gutter grid grid-cols-12 gap-gutter">
            <Label className="col-span-12 md:col-span-2">Disciplinas</Label>
            <div className="col-span-12 md:col-span-7"><ServiceList items={services.map(service => ({ label: service.shortName, href: `/servicos/${service.slug}` }))} activeLabel="Still Life" /><Button asChild variant="link" size="sm"><Link to="/servicos">Todas as especialidades →</Link></Button></div>
            <div className="col-span-6 md:col-span-3"><StudioFigure src={specStill} ratio="portrait" alt="Composição de produtos em still life com luz dirigida" width={800} height={1000} loading="lazy" /></div>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="specialties-title">
        <Container>
          <SectionHeader label="01 / Especialidades" title={<span id="specialties-title">Um olhar para cada matéria</span>} aside="Produto, textura e luz." />
          <div className="editorial-gallery mt-gutter">
            {services.map((service, index) => (
              <article key={service.slug} className={`editorial-gallery-item editorial-item-${index}`}>
                <Link to="/servicos/$slug" params={{ slug: service.slug }} aria-label={`Conheça ${service.name.toLowerCase()}`}>
                  <StudioFigure ratio={index === 1 || index === 3 ? "landscape" : "portrait"} src={specialtyImages[service.slug]} alt={`Exemplo de ${service.name.toLowerCase()} realizada pelo ${STUDIO.name}`} width={800} height={1000} loading="lazy" />
                </Link>
                <div className="flex justify-between items-start gap-gutter mt-gutter">
                  <div><span className="block text-small">{service.name}</span><Label>{service.shortName}</Label></div><Label>{service.number} ↗</Label>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <section aria-labelledby="light-title" className="dark bg-background text-foreground px-gutter py-gutter">
        <Container>
          <SectionHeader label="Luz & matéria" title={<span id="light-title">O detalhe faz a imagem</span>} />
          <div className="mt-gutter"><StudioFigure src={specJewelry} ratio="landscape" alt="Joias fotografadas com controle preciso de brilho e reflexos" width={800} height={1000} loading="lazy" /></div>
        </Container>
      </section>

      <Section aria-labelledby="autoridade-title">
        <Container>
          <SectionHeader label="02 / Estrutura" title={<span id="autoridade-title">Mais de dez anos de rigor técnico em estúdio próprio</span>} />
          <div className="grid grid-cols-12 gap-gutter mt-gutter">
            <div className="col-span-12 md:col-span-5"><StudioFigure src={specMotos} ratio="portrait" alt="Motocicleta em produção fotográfica com iluminação controlada" width={800} height={1000} loading="lazy" /></div>
            <div className="col-span-12 md:col-span-5 md:col-start-7 md:pt-section">
              <StudioFigure src={specProducts} ratio="landscape" alt="Fotografia publicitária de produto com destaque para texturas" width={800} height={1000} loading="lazy" />
              <p className="text-body text-muted-foreground mt-gutter">Sediado em {STUDIO.address.neighborhood}, {STUDIO.address.city}, nosso estúdio é equipado com tecnologia de médio formato (Phase One e Hasselblad) e infraestrutura completa para e-commerce e publicidade premium.</p>
              <div className="grid grid-cols-3 gap-gutter mt-gutter border-t border-border pt-gutter">
                <div><span className="text-h2">500+</span><Label className="block">Campanhas</Label></div>
                <div><span className="text-h2">120+</span><Label className="block">Marcas</Label></div>
                <div><span className="text-h2">12k</span><Label className="block">Resolução</Label></div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <section aria-labelledby="depoimentos-title" className="dark bg-background text-foreground px-gutter py-gutter">
        <Container>
          <SectionHeader label="O diálogo" title={<span id="depoimentos-title">A imagem encontra a marca</span>} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-gutter">
            <blockquote><p className="text-h3 mb-gutter">“A precisão técnica e o olhar para as texturas dos materiais elevaram o patamar visual do nosso e-commerce. Um parceiro indispensável.”</p><cite className="not-italic text-small">Ricardo Mendes · Diretor Criativo, Veloci Motors</cite></blockquote>
            <blockquote><p className="text-h3 mb-gutter">“Trabalho impecável em still life. Conseguiram captar a transparência e o brilho das gemas de forma única, sem pós-produção excessiva.”</p><cite className="not-italic text-small">Ana Clara Luz · CEO, Aura Joias</cite></blockquote>
          </div>
          <div className="grid grid-cols-3 gap-gutter mt-gutter">
            {[specFood, specEcom, specStill].map((src, index) => <StudioFigure key={src} src={src} ratio="portrait" alt={["Fotografia gastronômica com luz editorial", "Produtos fotografados para e-commerce", "Composição de objetos em still life"][index]} width={800} height={1000} loading="lazy" />)}
          </div>
        </Container>
      </section>

      <Section aria-labelledby="cta-title">
        <Container>
          <SectionHeader label="Próximo capítulo" title={<span id="cta-title">Vamos criar a próxima imagem?</span>} />
          <div className="grid grid-cols-12 gap-gutter pt-section">
            <p className="col-span-12 md:col-span-5 md:col-start-3 text-body text-muted-foreground">Fotografia de produtos com precisão técnica. Da primeira conversa à entrega final, cada detalhe a serviço da sua marca.</p>
            <div className="col-span-12 md:col-span-4"><Button asChild variant="outline" size="lg"><Link to="/contato">Solicitar orçamento →</Link></Button></div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
