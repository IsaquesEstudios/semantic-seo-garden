import { StudioFigure } from "@/components/studio-figure";
import { Button, Heading, Label } from "@/design-system/photoestudio-2b65f8";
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
          "Especialidades do nosso estúdio: fotógrafo de motos, comida, joias, produtos para site, still e direção de arte. Estúdio próprio em São Paulo.",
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
    <main className="break-words px-gutter">
      <section aria-labelledby="servicos-title" className="py-gutter md:py-gutter site-width mx-auto">
        <Label tone="muted" className="mb-gutter">Especialidades</Label>
        <Heading as="h1" size="h2"
          id="servicos-title"
         className="mb-gutter">
          Serviços de fotografia profissional de produtos
        </Heading>
        <p className="text-body text-muted-foreground text-pretty">
          Cada categoria exige luz, lente e tratamento próprios. Conheça as seis especialidades do estúdio e escolha
          a que melhor atende ao seu produto.
        </p>
      </section>

      <section aria-labelledby="lista-servicos-title" className="pb-gutter site-width mx-auto">
        <h2 id="lista-servicos-title" className="sr-only">Lista de serviços oferecidos</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter bg-border list-none">
          {services.map((service) => (
            <li key={service.slug}>
              <article className="bg-background p-gutter md:p-gutter h-full flex flex-col gap-gutter">
                <StudioFigure ratio="landscape" src={service.image} alt={service.imageAlt} width={1280} height={960} loading="lazy" decoding="async" />
                <Label tone="muted">
                  {service.number} / {service.shortName}
                </Label>
                <Heading as="h3" size="h3">{service.name}</Heading>
                <p className="text-muted-foreground text-pretty flex-1">{service.hero}</p>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="inline-flex items-center text-small font-medium text-foreground hover:text-muted-foreground transition-colors mt-auto"
                >
                  Conheça nosso serviço de {service.shortName.toLowerCase()} →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-gutter site-width mx-auto text-center border-t border-border">
        <Heading as="h2" size="h2" className="mb-gutter">
          Não encontrou a categoria do seu produto?
        </Heading>
        <p className="text-muted-foreground mb-gutter mx-auto">
          Fale com o estúdio — atendemos categorias específicas sob demanda.
        </p>
        <Button asChild variant="outline" size="sm"><Link
          to="/contato"
        >
          Solicitar orçamento personalizado
        </Link></Button>
      </section>
    </main>
  );
}
