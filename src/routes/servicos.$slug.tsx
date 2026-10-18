import { StudioFigure } from "@/components/studio-figure";
import { Button, Heading, Label } from "@/design-system/photoestudio-2b65f8";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getService, services } from "@/data/services";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [
      { name: "twitter:card", content: "summary_large_image" },] };
    const { service } = loaderData;
    return {
      meta: [
        { name: "twitter:card", content: "summary_large_image" },
        { title: service.metaTitle },
        { name: "description", content: service.metaDescription },
        { property: "og:title", content: service.metaTitle },
        { property: "og:description", content: service.metaDescription },
        { property: "og:url", content: `/servicos/${service.slug}` },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: `/servicos/${service.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.metaDescription,
            provider: {
              "@type": "ProfessionalService",
              name: STUDIO.name,
              address: {
                "@type": "PostalAddress",
                addressLocality: STUDIO.address.city,
                addressRegion: STUDIO.address.state,
                addressCountry: STUDIO.address.country,
              },
            },
            areaServed: STUDIO.address.city,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faq.map((q) => ({
              "@type": "Question",
              name: q.question,
              acceptedAnswer: { "@type": "Answer", text: q.answer },
            })),
          }),
        },
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: () => (
    <main className="break-words flex min-h-screen items-center justify-center px-gutter">
      <div className="text-center">
        <Heading as="h1" size="h1">Serviço não encontrado</Heading>
        <p className="mt-gutter text-muted-foreground">
          <Link to="/servicos" className="underline">Ver todos os serviços</Link>
        </p>
      </div>
    </main>
  ),
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <main className="break-words px-gutter">
      <section aria-labelledby="service-title" className="pt-gutter pb-gutter md:pt-gutter md:pb-gutter site-width mx-auto">
        <nav aria-label="Trilha de navegação" className="text-small text-muted-foreground mb-gutter">
          <Link to="/" className="hover:text-foreground">Início</Link>
          <span aria-hidden> / </span>
          <Link to="/servicos" className="hover:text-foreground">Serviços</Link>
          <span aria-hidden> / </span>
          <span className="text-foreground">{service.shortName}</span>
        </nav>
        <Label tone="muted" className="mb-gutter">
          {service.number} / {service.shortName}
        </Label>
        <Heading as="h1" size="h1" id="service-title" className="mb-gutter">
          {service.h1}
        </Heading>
        <p className="text-body text-muted-foreground text-pretty">{service.hero}</p>
      </section>

      <section aria-label="Imagem de referência" className="site-width mx-auto pb-gutter">
        <figure className="overflow-hidden">
          <StudioFigure ratio="landscape" src={service.image}
            alt={service.imageAlt}
            width={1280}
            height={960}
            loading="eager"
            fetchPriority="high"
            decoding="async" />
          <figcaption className="sr-only">{service.imageAlt}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="sobre-title" className="py-gutter md:py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="sobre-title" className="mb-gutter">Sobre o serviço</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-start">
          <div className="space-y-gutter">
            {service.intro.map((p: string, i: number) => (
              <p key={i} className="text-foreground text-pretty">{p}</p>
            ))}
          </div>
          <figure className="overflow-hidden">
            <StudioFigure ratio="landscape" src={service.detailImage}
              alt={service.detailImageAlt}
              width={1280}
              height={960}
              loading="lazy"
              decoding="async" />
            <figcaption className="sr-only">{service.detailImageAlt}</figcaption>
          </figure>
        </div>
      </section>


      <section aria-labelledby="logistica-title" className="py-gutter md:py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="logistica-title" className="mb-gutter">Como atendemos</Heading>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">{service.logistics.title}</Heading>
            <p className="text-muted-foreground text-pretty">{service.logistics.description}</p>
          </article>
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">{service.retouching.title}</Heading>
            <p className="text-muted-foreground text-pretty">{service.retouching.description}</p>
          </article>
          {service.returnPolicy ? (
            <article>
              <Heading as="h3" size="h3" className="mb-gutter">{service.returnPolicy.title}</Heading>
              <p className="text-muted-foreground text-pretty">{service.returnPolicy.description}</p>
            </article>
          ) : (
            <article>
              <Heading as="h3" size="h3" className="mb-gutter">Prazo e formatos</Heading>
              <p className="text-muted-foreground text-pretty">{service.turnaround}</p>
            </article>
          )}
        </div>
      </section>

      <section aria-labelledby="ideal-title" className="py-gutter md:py-gutter site-width mx-auto border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div>
            <Heading as="h2" size="h2" id="ideal-title" className="mb-gutter">Ideal para</Heading>
            <ul className="space-y-gutter list-none">
              {service.idealFor.map((item: string) => (
                <li key={item} className="flex gap-gutter text-foreground">
                  <span aria-hidden className="text-muted-foreground mt-gutter">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Heading as="h2" size="h2" className="mb-gutter">Condições comerciais</Heading>
            <dl className="space-y-gutter">
              <div>
                <dt className="text-small uppercase text-muted-foreground mb-gutter">Prazo de entrega</dt>
                <dd className="text-foreground text-pretty">{service.turnaround}</dd>
              </div>
              <div>
                <dt className="text-small uppercase text-muted-foreground mb-gutter">Direitos de uso</dt>
                <dd className="text-foreground text-pretty">{service.usageRights}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="entregaveis-title" className="py-gutter md:py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="entregaveis-title" className="mb-gutter">O que entregamos</Heading>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter list-none">
          {service.deliverables.map((d: string) => (
            <li key={d} className="flex gap-gutter text-foreground">
              <span aria-hidden className="text-muted-foreground mt-gutter">—</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="processo-title" className="py-gutter md:py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="processo-title" className="mb-gutter">Processo</Heading>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-gutter list-none">
          {service.process.map((step: { title: string; description: string }, i: number) => (
            <li key={step.title}>
              <article>
                <span className="text-small font-sans text-muted-foreground">0{i + 1}</span>
                <Heading as="h3" size="h3" className="mt-gutter mb-gutter">{step.title}</Heading>
                <p className="text-muted-foreground text-pretty">{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-title" className="py-gutter md:py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="faq-title" className="mb-gutter">Perguntas frequentes</Heading>
        <dl className="space-y-gutter">
          {service.faq.map((q: { question: string; answer: string }) => (
            <div key={q.question}>
              <dt className="text-body font-medium text-foreground mb-gutter">{q.question}</dt>
              <dd className="text-muted-foreground text-pretty">{q.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="outros-title" className="py-gutter md:py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="outros-title" className="mb-gutter">Outras especialidades</Heading>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter list-none">
          {others.map((s) => (
            <li key={s.slug}>
              <article className="flex flex-col gap-gutter">
                <Link to="/servicos/$slug" params={{ slug: s.slug }} className="block overflow-hidden">
                  <StudioFigure ratio="landscape" src={s.image}
                    alt={s.imageAlt}
                    loading="lazy" />
                </Link>
                <span className="block font-sans text-h3 text-foreground">{s.name}</span>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: s.slug }}
                  className="text-small font-medium text-foreground hover:text-foreground"
                >
                  Conhecer {s.shortName.toLowerCase()} →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-gutter md:py-gutter site-width mx-auto text-center border-t border-border">
        <Heading as="h2" size="h2" className="mb-gutter">
          Vamos discutir seu projeto de {service.shortName.toLowerCase()}?
        </Heading>
        <Button asChild variant="outline" size="sm"><Link
          to="/contato"
        >
          Solicitar orçamento para {service.shortName.toLowerCase()}
        </Link></Button>
      </section>
    </main>
  );
}
