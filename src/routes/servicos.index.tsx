import { MediaFrame, Button, Heading, IndexLabel } from "@/design-system/cozy-code-library-c3e513";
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
    <main className="break-words px-6">
      <section aria-labelledby="servicos-title" className="py-12 md:py-16 max-w-7xl mx-auto">
        <IndexLabel tone="muted" className="mb-6">Especialidades</IndexLabel>
        <Heading as="h1" size="h2"
          id="servicos-title"
         className="mb-8 max-w-3xl">
          Serviços de fotografia profissional de produtos
        </Heading>
        <p className="text-lg text-muted-foreground max-w-3xl text-pretty">
          Cada categoria exige luz, lente e tratamento próprios. Conheça as seis especialidades do estúdio e escolha
          a que melhor atende ao seu produto.
        </p>
      </section>

      <section aria-labelledby="lista-servicos-title" className="pb-16 max-w-7xl mx-auto">
        <h2 id="lista-servicos-title" className="sr-only">Lista de serviços oferecidos</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border list-none">
          {services.map((service) => (
            <li key={service.slug}>
              <article className="bg-background p-6 md:p-8 h-full flex flex-col gap-6">
                <MediaFrame ratio="wide" recording={false}><img src={service.image} alt={service.imageAlt} width={1280} height={960} loading="lazy" decoding="async" /></MediaFrame>
                <IndexLabel tone="muted">
                  {service.number} / {service.shortName}
                </IndexLabel>
                <Heading as="h3" size="h4">{service.name}</Heading>
                <p className="text-muted-foreground text-pretty flex-1">{service.hero}</p>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="inline-flex items-center text-sm font-medium text-foreground hover:text-muted-foreground transition-colors mt-auto"
                >
                  Conheça nosso serviço de {service.shortName.toLowerCase()} →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16 max-w-7xl mx-auto text-center border-t border-border">
        <Heading as="h2" size="h2" className="mb-8">
          Não encontrou a categoria do seu produto?
        </Heading>
        <p className="text-muted-foreground mb-8 max-w-3xl mx-auto">
          Fale com o estúdio — atendemos categorias específicas sob demanda.
        </p>
        <Button asChild variant="secondary" size="sm"><Link
          to="/contato"
        >
          Solicitar orçamento personalizado
        </Link></Button>
      </section>
    </main>
  );
}
