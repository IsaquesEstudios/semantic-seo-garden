import { Button, Heading, IndexLabel, MediaFrame } from "@/design-system/cozy-code-library-c3e513";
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
    <main className="break-words flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <Heading as="h1" size="h1">Serviço não encontrado</Heading>
        <p className="mt-4 text-muted-foreground">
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
    <main className="break-words px-6">
      <section aria-labelledby="service-title" className="pt-12 pb-10 md:pt-16 md:pb-12 max-w-7xl mx-auto">
        <nav aria-label="Trilha de navegação" className="text-xs text-muted-foreground mb-5">
          <Link to="/" className="hover:text-foreground">Início</Link>
          <span aria-hidden> / </span>
          <Link to="/servicos" className="hover:text-foreground">Serviços</Link>
          <span aria-hidden> / </span>
          <span className="text-foreground">{service.shortName}</span>
        </nav>
        <IndexLabel tone="muted" className="mb-6">
          {service.number} / {service.shortName}
        </IndexLabel>
        <Heading as="h1" size="h1" id="service-title" className="mb-5">
          {service.h1}
        </Heading>
        <p className="text-lg text-muted-foreground max-w-3xl text-pretty">{service.hero}</p>
      </section>

      <section aria-label="Imagem de referência" className="max-w-7xl mx-auto pb-8">
        <figure className="overflow-hidden rounded-md">
          <MediaFrame ratio="video" recording={false}><img
            src={service.image}
            alt={service.imageAlt}
            width={1280}
            height={960}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          /></MediaFrame>
          <figcaption className="sr-only">{service.imageAlt}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="sobre-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="sobre-title" className="mb-6">Sobre o serviço</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            {service.intro.map((p: string, i: number) => (
              <p key={i} className="text-foreground text-pretty leading-relaxed">{p}</p>
            ))}
          </div>
          <figure className="overflow-hidden rounded-md">
            <MediaFrame ratio="video" recording={false}><img
              src={service.detailImage}
              alt={service.detailImageAlt}
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
            /></MediaFrame>
            <figcaption className="sr-only">{service.detailImageAlt}</figcaption>
          </figure>
        </div>
      </section>


      <section aria-labelledby="logistica-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="logistica-title" className="mb-6">Como atendemos</Heading>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <article>
            <Heading as="h3" size="h4" className="mb-3">{service.logistics.title}</Heading>
            <p className="text-muted-foreground text-pretty leading-relaxed">{service.logistics.description}</p>
          </article>
          <article>
            <Heading as="h3" size="h4" className="mb-3">{service.retouching.title}</Heading>
            <p className="text-muted-foreground text-pretty leading-relaxed">{service.retouching.description}</p>
          </article>
          {service.returnPolicy ? (
            <article>
              <Heading as="h3" size="h4" className="mb-3">{service.returnPolicy.title}</Heading>
              <p className="text-muted-foreground text-pretty leading-relaxed">{service.returnPolicy.description}</p>
            </article>
          ) : (
            <article>
              <Heading as="h3" size="h4" className="mb-3">Prazo e formatos</Heading>
              <p className="text-muted-foreground text-pretty leading-relaxed">{service.turnaround}</p>
            </article>
          )}
        </div>
      </section>

      <section aria-labelledby="ideal-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <Heading as="h2" size="h2" id="ideal-title" className="mb-5">Ideal para</Heading>
            <ul className="space-y-3 list-none">
              {service.idealFor.map((item: string) => (
                <li key={item} className="flex gap-3 text-foreground">
                  <span aria-hidden className="text-muted-foreground mt-1">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Heading as="h2" size="h2" className="mb-5">Condições comerciais</Heading>
            <dl className="space-y-6">
              <div>
                <dt className="text-sm uppercase tracking-normal text-muted-foreground mb-2">Prazo de entrega</dt>
                <dd className="text-foreground text-pretty">{service.turnaround}</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-normal text-muted-foreground mb-2">Direitos de uso</dt>
                <dd className="text-foreground text-pretty">{service.usageRights}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="entregaveis-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="entregaveis-title" className="mb-6">O que entregamos</Heading>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none">
          {service.deliverables.map((d: string) => (
            <li key={d} className="flex gap-3 text-foreground">
              <span aria-hidden className="text-muted-foreground mt-1">—</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="processo-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="processo-title" className="mb-6">Processo</Heading>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-8 list-none">
          {service.process.map((step: { title: string; description: string }, i: number) => (
            <li key={step.title}>
              <article>
                <span className="text-xs font-mono text-muted-foreground">0{i + 1}</span>
                <Heading as="h3" size="h4" className="mt-2 mb-2">{step.title}</Heading>
                <p className="text-muted-foreground text-pretty">{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="faq-title" className="mb-6">Perguntas frequentes</Heading>
        <dl className="space-y-8">
          {service.faq.map((q: { question: string; answer: string }) => (
            <div key={q.question}>
              <dt className="text-lg font-medium text-foreground mb-2">{q.question}</dt>
              <dd className="text-muted-foreground text-pretty">{q.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="outros-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="outros-title" className="mb-5">Outras especialidades</Heading>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none">
          {others.map((s) => (
            <li key={s.slug}>
              <article className="flex flex-col gap-4">
                <Link to="/servicos/$slug" params={{ slug: s.slug }} className="block overflow-hidden rounded-md">
                  <MediaFrame ratio="video" recording={false}><img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                  /></MediaFrame>
                </Link>
                <span className="block font-sans text-xl text-foreground">{s.name}</span>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: s.slug }}
                  className="text-sm font-medium text-foreground hover:text-foreground"
                >
                  Conhecer {s.shortName.toLowerCase()} →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-14 md:py-16 max-w-7xl mx-auto text-center border-t border-border">
        <Heading as="h2" size="h2" className="mb-5">
          Vamos discutir seu projeto de {service.shortName.toLowerCase()}?
        </Heading>
        <Button asChild variant="secondary" size="sm"><Link
          to="/contato"
        >
          Solicitar orçamento para {service.shortName.toLowerCase()}
        </Link></Button>
      </section>
    </main>
  );
}
