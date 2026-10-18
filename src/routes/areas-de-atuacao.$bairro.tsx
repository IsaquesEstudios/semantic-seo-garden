import products from "@/assets/specialty-products.webp";
import ecommerce from "@/assets/specialty-ecommerce.webp";
import { EditorialHeading as Heading } from "@/components/editorial-heading";
import { EditorialCover } from "@/components/editorial-cover";
import { Button, Label } from "@/design-system/photoestudio-2b65f8";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getArea } from "@/data/areas";
import { services } from "@/data/services";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/areas-de-atuacao/$bairro")({
  loader: ({ params }) => {
    const area = getArea(params.bairro);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },] };
    const { area } = loaderData;
    return {
      meta: [
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:type", content: "website" },
        { title: area.metaTitle },
        { name: "description", content: area.metaDescription },
        { property: "og:title", content: area.metaTitle },
        { property: "og:description", content: area.metaDescription },
        { property: "og:url", content: `/areas-de-atuacao/${area.slug}` },
      ],
      links: [{ rel: "canonical", href: `/areas-de-atuacao/${area.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: `${STUDIO.name} — ${area.name}`,
            description: area.metaDescription,
            email: STUDIO.email,
            telephone: STUDIO.phone,
            address: {
              "@type": "PostalAddress",
              streetAddress: STUDIO.address.street,
              addressLocality: STUDIO.address.city,
              addressRegion: STUDIO.address.state,
              postalCode: STUDIO.address.zip,
              addressCountry: STUDIO.address.country,
            },
            areaServed: { "@type": "Place", name: `${area.name}, ${STUDIO.address.city}` },
          }),
        },
      ],
    };
  },
  component: AreaPage,
  notFoundComponent: () => (
    <main className="break-words flex min-h-screen items-center justify-center px-gutter">
      <div className="text-center">
        <Heading as="h1" size="h1">Região não encontrada</Heading>
        <p className="mt-gutter text-muted-foreground">
          <Link to="/contato" className="underline">Fale com o estúdio</Link>
        </p>
      </div>
    </main>
  ),
});

function AreaPage() {
  const { area } = Route.useLoaderData();
  return (
    <main className="editorial-page break-words px-gutter">
      <EditorialCover id="area-title" title={`Fotógrafo de produtos em ${area.name}, ${STUDIO.address.city}`} label={`Isaques Estúdios / ${area.name}`}
        images={[{ src: products, alt: "Fotografia de produto para marcas atendidas em São Paulo" }, { src: ecommerce, alt: "Produtos fotografados para catálogo e e-commerce" }]} />
      <section aria-label="Atendimento local" className="py-gutter site-width mx-auto">
        <nav aria-label="Trilha de navegação" className="text-small text-muted-foreground mb-gutter">
          <Link to="/" className="hover:text-foreground">Início</Link>
          <span aria-hidden> / </span>
          <span className="text-foreground">Áreas de atuação / {area.name}</span>
        </nav>
        <Label tone="muted" className="mb-gutter">Atendimento local · {STUDIO.address.city}</Label>
        <p className="text-body text-muted-foreground text-pretty">{area.description}</p>
      </section>

      <section aria-labelledby="cobertura-title" className="py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="cobertura-title" className="mb-gutter">
          Cobertura em {area.name}
        </Heading>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter list-none">
          {area.highlights.map((h: string) => (
            <li key={h}>
              <article className="py-gutter border-t border-border h-full">
                <p className="text-foreground">{h}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="servicos-area-title" className="py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="servicos-area-title" className="mb-gutter">
          Serviços disponíveis em {area.name}
        </Heading>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter list-none">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                to="/servicos/$slug"
                params={{ slug: s.slug }}
                className="block py-gutter border-t border-border focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Heading as="h3" size="h3">
                  {s.name} em {area.name}
                </Heading>
                <span className="text-small text-muted-foreground">Saiba mais sobre {s.shortName.toLowerCase()} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contato-area-title" className="py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="contato-area-title" className="mb-gutter">Como nos encontrar</Heading>
        <address className="not-italic text-foreground space-y-gutter">
          <p><strong className="font-medium text-foreground">{STUDIO.name}</strong></p>
          <p>
            {STUDIO.address.street}<br />
            {STUDIO.address.neighborhood}, {STUDIO.address.city} — {STUDIO.address.state}<br />
            CEP {STUDIO.address.zip}
          </p>
          <p>
            <a href={STUDIO.phoneHref} className="hover:text-foreground underline">{STUDIO.phone}</a> ·{" "}
            <a href={`mailto:${STUDIO.email}`} className="hover:text-foreground underline">{STUDIO.email}</a>
          </p>
        </address>
      </section>

      <section className="py-section site-width mx-auto text-center border-t border-border">
        <Heading as="h2" size="h2" className="mb-gutter">
          Atendemos sua marca em {area.name}
        </Heading>
        <Button asChild variant="outline" size="sm"><Link
          to="/contato"
        >
          Solicitar orçamento em {area.name}
        </Link></Button>
      </section>
    </main>
  );
}
