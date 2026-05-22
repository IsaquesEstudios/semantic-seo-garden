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
    if (!loaderData) return { meta: [] };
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
    <main className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-serif text-4xl italic text-zinc-900">Serviço não encontrado</h1>
        <p className="mt-4 text-zinc-600">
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
    <main className="px-6">
      <section aria-labelledby="service-title" className="pt-12 pb-10 md:pt-16 md:pb-12 max-w-7xl mx-auto">
        <nav aria-label="Trilha de navegação" className="text-xs text-zinc-500 mb-5">
          <Link to="/" className="hover:text-zinc-900">Início</Link>
          <span aria-hidden> / </span>
          <Link to="/servicos" className="hover:text-zinc-900">Serviços</Link>
          <span aria-hidden> / </span>
          <span className="text-zinc-700">{service.shortName}</span>
        </nav>
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">
          {service.number} / {service.shortName}
        </p>
        <h1 id="service-title" className="text-5xl md:text-6xl font-serif italic text-zinc-900 leading-none text-balance mb-5">
          {service.h1}
        </h1>
        <p className="text-lg text-zinc-600 max-w-[55ch] text-pretty">{service.hero}</p>
      </section>

      <section aria-label="Imagem de referência" className="max-w-7xl mx-auto pb-8">
        <figure className="overflow-hidden rounded-2xl ring-1 ring-zinc-950/5">
          <img
            src={service.image}
            alt={service.imageAlt}
            width={1280}
            height={960}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-[60vh] object-cover"
          />
          <figcaption className="sr-only">{service.imageAlt}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="sobre-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="sobre-title" className="text-3xl font-serif text-zinc-900 mb-6">Sobre o serviço</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            {service.intro.map((p: string, i: number) => (
              <p key={i} className="text-zinc-700 text-pretty leading-relaxed">{p}</p>
            ))}
          </div>
          <figure className="overflow-hidden rounded-2xl ring-1 ring-zinc-950/5">
            <img
              src={service.detailImage}
              alt={service.detailImageAlt}
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/3] object-cover"
            />
            <figcaption className="sr-only">{service.detailImageAlt}</figcaption>
          </figure>
        </div>
      </section>


      <section aria-labelledby="logistica-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="logistica-title" className="text-3xl font-serif text-zinc-900 mb-6">Como atendemos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">{service.logistics.title}</h3>
            <p className="text-zinc-600 text-pretty leading-relaxed">{service.logistics.description}</p>
          </article>
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">{service.retouching.title}</h3>
            <p className="text-zinc-600 text-pretty leading-relaxed">{service.retouching.description}</p>
          </article>
          {service.returnPolicy ? (
            <article>
              <h3 className="text-lg font-medium text-zinc-900 mb-3">{service.returnPolicy.title}</h3>
              <p className="text-zinc-600 text-pretty leading-relaxed">{service.returnPolicy.description}</p>
            </article>
          ) : (
            <article>
              <h3 className="text-lg font-medium text-zinc-900 mb-3">Prazo e formatos</h3>
              <p className="text-zinc-600 text-pretty leading-relaxed">{service.turnaround}</p>
            </article>
          )}
        </div>
      </section>

      <section aria-labelledby="ideal-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-zinc-950/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 id="ideal-title" className="text-3xl font-serif text-zinc-900 mb-5">Ideal para</h2>
            <ul className="space-y-3 list-none">
              {service.idealFor.map((item: string) => (
                <li key={item} className="flex gap-3 text-zinc-700">
                  <span aria-hidden className="text-zinc-400 mt-1">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-serif text-zinc-900 mb-5">Condições comerciais</h2>
            <dl className="space-y-6">
              <div>
                <dt className="text-sm uppercase tracking-[0.15em] text-zinc-500 mb-2">Prazo de entrega</dt>
                <dd className="text-zinc-700 text-pretty">{service.turnaround}</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-[0.15em] text-zinc-500 mb-2">Direitos de uso</dt>
                <dd className="text-zinc-700 text-pretty">{service.usageRights}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="entregaveis-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="entregaveis-title" className="text-3xl font-serif text-zinc-900 mb-6">O que entregamos</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none">
          {service.deliverables.map((d: string) => (
            <li key={d} className="flex gap-3 text-zinc-700">
              <span aria-hidden className="text-zinc-400 mt-1">—</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="processo-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="processo-title" className="text-3xl font-serif text-zinc-900 mb-6">Processo</h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-8 list-none">
          {service.process.map((step: { title: string; description: string }, i: number) => (
            <li key={step.title}>
              <article>
                <span className="text-xs font-mono text-zinc-400">0{i + 1}</span>
                <h3 className="text-lg font-medium text-zinc-900 mt-2 mb-2">{step.title}</h3>
                <p className="text-zinc-600 text-pretty">{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="faq-title" className="text-3xl font-serif text-zinc-900 mb-6">Perguntas frequentes</h2>
        <dl className="space-y-8">
          {service.faq.map((q: { question: string; answer: string }) => (
            <div key={q.question}>
              <dt className="text-lg font-medium text-zinc-900 mb-2">{q.question}</dt>
              <dd className="text-zinc-600 text-pretty">{q.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="outros-title" className="py-10 md:py-12 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="outros-title" className="text-2xl font-serif text-zinc-900 mb-5">Outras especialidades</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none">
          {others.map((s) => (
            <li key={s.slug}>
              <article className="flex flex-col gap-4">
                <Link to="/servicos/$slug" params={{ slug: s.slug }} className="block overflow-hidden rounded-xl ring-1 ring-zinc-950/5">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover hover:scale-[1.02] transition-transform"
                  />
                </Link>
                <span className="block font-serif italic text-xl text-zinc-900">{s.name}</span>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: s.slug }}
                  className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
                >
                  Conhecer {s.shortName.toLowerCase()} →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-14 md:py-16 max-w-7xl mx-auto text-center border-t border-zinc-950/5">
        <h2 className="text-3xl md:text-4xl font-serif italic text-zinc-900 mb-5">
          Vamos discutir seu projeto de {service.shortName.toLowerCase()}?
        </h2>
        <Link
          to="/contato"
          className="inline-flex items-center text-sm font-medium py-3 px-5 bg-zinc-900 text-zinc-50 rounded-full hover:bg-zinc-800 transition-colors"
        >
          Solicitar orçamento para {service.shortName.toLowerCase()}
        </Link>
      </section>
    </main>
  );
}
