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
    if (!loaderData) return { meta: [] };
    const { area } = loaderData;
    return {
      meta: [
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
    <main className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-serif text-4xl italic text-zinc-900">Região não encontrada</h1>
        <p className="mt-4 text-zinc-600">
          <Link to="/contato" className="underline">Fale com o estúdio</Link>
        </p>
      </div>
    </main>
  ),
});

function AreaPage() {
  const { area } = Route.useLoaderData();

  return (
    <main className="px-6">
      <section aria-labelledby="area-title" className="py-24 md:py-32 max-w-5xl mx-auto">
        <nav aria-label="Trilha de navegação" className="text-xs text-zinc-500 mb-8">
          <Link to="/" className="hover:text-zinc-900">Início</Link>
          <span aria-hidden> / </span>
          <span className="text-zinc-700">Áreas de atuação / {area.name}</span>
        </nav>
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">
          Atendimento local · {STUDIO.address.city}
        </p>
        <h1 id="area-title" className="text-5xl md:text-6xl font-serif italic text-zinc-900 leading-none text-balance mb-8">
          Fotógrafo de produtos em {area.name}, {STUDIO.address.city}
        </h1>
        <p className="text-lg text-zinc-600 max-w-[60ch] text-pretty">{area.description}</p>
      </section>

      <section aria-labelledby="cobertura-title" className="py-16 max-w-5xl mx-auto border-t border-zinc-950/5">
        <h2 id="cobertura-title" className="text-3xl font-serif text-zinc-900 mb-10">
          Cobertura em {area.name}
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none">
          {area.highlights.map((h: string) => (
            <li key={h}>
              <article className="p-6 bg-zinc-100/50 rounded-xl ring-1 ring-black/5 h-full">
                <p className="text-zinc-700">{h}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="servicos-area-title" className="py-16 max-w-5xl mx-auto border-t border-zinc-950/5">
        <h2 id="servicos-area-title" className="text-3xl font-serif text-zinc-900 mb-10">
          Serviços disponíveis em {area.name}
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                to="/servicos/$slug"
                params={{ slug: s.slug }}
                className="block p-5 rounded-xl bg-zinc-100/50 ring-1 ring-black/5 hover:bg-zinc-100 transition-colors"
              >
                <h3 className="font-serif italic text-lg text-zinc-900">
                  {s.name} em {area.name}
                </h3>
                <span className="text-sm text-zinc-600">Saiba mais sobre {s.shortName.toLowerCase()} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contato-area-title" className="py-16 max-w-5xl mx-auto border-t border-zinc-950/5">
        <h2 id="contato-area-title" className="text-3xl font-serif text-zinc-900 mb-8">Como nos encontrar</h2>
        <address className="not-italic text-zinc-700 space-y-2">
          <p><strong className="font-medium text-zinc-900">{STUDIO.name}</strong></p>
          <p>
            {STUDIO.address.street}<br />
            {STUDIO.address.neighborhood}, {STUDIO.address.city} — {STUDIO.address.state}<br />
            CEP {STUDIO.address.zip}
          </p>
          <p>
            <a href={STUDIO.phoneHref} className="hover:text-zinc-900 underline">{STUDIO.phone}</a> ·{" "}
            <a href={`mailto:${STUDIO.email}`} className="hover:text-zinc-900 underline">{STUDIO.email}</a>
          </p>
        </address>
      </section>

      <section className="py-24 max-w-5xl mx-auto text-center border-t border-zinc-950/5">
        <h2 className="text-3xl md:text-4xl font-serif italic text-zinc-900 mb-8">
          Atendemos sua marca em {area.name}
        </h2>
        <Link
          to="/contato"
          className="inline-flex items-center text-sm font-medium py-3 px-5 bg-zinc-900 text-zinc-50 rounded-full hover:bg-zinc-800 transition-colors"
        >
          Solicitar orçamento em {area.name}
        </Link>
      </section>
    </main>
  );
}
