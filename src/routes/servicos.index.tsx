import { StudioFigure } from "@/components/studio-figure";
import { Button, Container, Label } from "@/design-system/photoestudio-2b65f8";
import { EditorialCover } from "@/components/editorial-cover";
import { EditorialHeading } from "@/components/editorial-heading";
import heroWatch from "@/assets/hero-watch.webp";
import jewelry from "@/assets/specialty-jewelry.webp";
import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/data/services";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/servicos/")({
  head: () => ({
    meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { title: `Serviços de fotografia profissional | ${STUDIO.name}` },
      {
        name: "description",
        content:
          "Fotografia de motos, comida, joias, produtos e still em São Paulo. Produção em estúdios alugados e com envio de peças. Solicite orçamento.",
      },
      { property: "og:title", content: `Serviços de fotografia profissional | ${STUDIO.name}` },
      {
        property: "og:description",
        content: "Fotografia profissional de produtos: motos, comida, joias, e-commerce e still em São Paulo.",
      },
      { property: "og:url", content: "/servicos" },
    ],
    links: [{ rel: "canonical", href: "/servicos" }],
  }),
  component: ServicosPage,
});

function ServicosPage() {
  return (
    <main className="editorial-page editorial-services">
      <EditorialCover id="servicos-title" title="Serviços de fotografia profissional de produtos" label="Isaques Estúdios / Especialidades"
        images={[{ src: heroWatch, alt: "Relógio fotografado com luz dirigida para campanha de produto" }, { src: jewelry, alt: "Fotografia de joia com controle de brilho e reflexos" }]} />
      <section className="editorial-block">
        <Container>
        <div className="editorial-portfolio-intro">
        <EditorialHeading as="h2">Um olhar para cada produto</EditorialHeading>
        <p className="text-small text-muted-foreground text-pretty">
          Cada categoria exige luz, lente e tratamento próprios. Conheça as seis especialidades do estúdio e escolha
          a que melhor atende ao seu produto.
          {" "}Trabalhamos em estúdios alugados e também recebemos produtos enviados por você. Fotografamos, apresentamos as imagens para aprovação e só então finalizamos o serviço.
        </p>
        </div>
        </Container>
      </section>

      <section aria-labelledby="lista-servicos-title" className="px-gutter pb-section">
        <Container>
        <h2 id="lista-servicos-title" className="sr-only">Lista de serviços oferecidos</h2>
        <ul className="editorial-services-grid list-none">
          {services.map((service) => (
            <li key={service.slug}>
              <article className="flex flex-col gap-gutter">
                <div className="editorial-service-photo">
                  <Link to="/servicos/$slug" params={{ slug: service.slug }} aria-label={`Conheça ${service.name}`}>
                    <StudioFigure ratio="landscape" src={service.image} alt={service.imageAlt} width={1280} height={960} loading="lazy" decoding="async" />
                  </Link>
                  <div className="editorial-service-caption">
                <Label tone="muted">
                  {service.number} / {service.shortName}
                </Label>
                <span className="editorial-heading text-h3">{service.name}</span>
                  </div>
                </div>
                <p className="text-small text-muted-foreground text-pretty">{service.hero}</p>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="editorial-service-link text-small text-foreground mt-auto underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Conheça nosso serviço de {service.shortName.toLowerCase()} →
                </Link>
              </article>
            </li>
          ))}
        </ul>
        </Container>
      </section>

      <section className="editorial-block border-t border-border">
        <Container>
        <EditorialHeading as="h2" size="h2" className="mb-gutter">
          Não encontrou a categoria do seu produto?
        </EditorialHeading>
        <p className="text-muted-foreground mb-gutter mx-auto">
          Fale com o estúdio — atendemos categorias específicas sob demanda.
        </p>
        <Button asChild variant="outline" size="sm"><Link
          to="/contato"
        >
          Solicitar orçamento personalizado
        </Link></Button>
        </Container>
      </section>
    </main>
  );
}
