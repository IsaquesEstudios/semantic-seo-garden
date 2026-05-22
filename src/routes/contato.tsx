import { createFileRoute } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: `Contato e localização | ${STUDIO.name}` },
      {
        name: "description",
        content: `Fale com o ${STUDIO.name}, estúdio de fotografia de produtos em ${STUDIO.address.city}. Solicite orçamento por e-mail, telefone ou WhatsApp.`,
      },
      { property: "og:title", content: `Contato | ${STUDIO.name}` },
      {
        property: "og:description",
        content: `Estúdio de fotografia de produtos em ${STUDIO.address.city}. Endereço, telefone e formulário de orçamento.`,
      },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: STUDIO.name,
          email: STUDIO.email,
          telephone: STUDIO.phone,
          openingHours: "Mo-Fr 09:00-18:00",
          address: {
            "@type": "PostalAddress",
            streetAddress: STUDIO.address.street,
            addressLocality: STUDIO.address.city,
            addressRegion: STUDIO.address.state,
            postalCode: STUDIO.address.zip,
            addressCountry: STUDIO.address.country,
          },
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <main className="px-6">
      <section aria-labelledby="contato-title" className="py-24 md:py-32 max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">Contato</p>
        <h1 id="contato-title" className="text-5xl md:text-6xl font-serif italic text-zinc-900 leading-none text-balance mb-8 max-w-[20ch]">
          Fale com o estúdio
        </h1>
        <p className="text-lg text-zinc-600 max-w-[55ch] text-pretty">
          Conte sobre seu projeto: tipo de produto, volume, prazo e canais de uso. Respondemos em até um dia útil.
        </p>
      </section>

      <section aria-labelledby="formas-title" className="pb-16 max-w-7xl mx-auto">
        <h2 id="formas-title" className="sr-only">Formas de contato</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-950/5 ring-1 ring-zinc-950/5">
          <article className="bg-zinc-50 p-8">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">E-mail</h3>
            <a href={`mailto:${STUDIO.email}`} className="text-lg font-medium text-zinc-900 hover:text-zinc-600 transition-colors">
              {STUDIO.email}
            </a>
          </article>
          <article className="bg-zinc-50 p-8">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">Telefone</h3>
            <a href={STUDIO.phoneHref} className="text-lg font-medium text-zinc-900 hover:text-zinc-600 transition-colors">
              {STUDIO.phone}
            </a>
          </article>
          <article className="bg-zinc-50 p-8">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">Horário</h3>
            <p className="text-lg font-medium text-zinc-900">{STUDIO.hours}</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="endereco-title" className="py-16 max-w-7xl mx-auto border-t border-zinc-950/5 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 id="endereco-title" className="text-3xl font-serif text-zinc-900 mb-6">Localização do estúdio</h2>
          <address className="not-italic text-zinc-700 space-y-2">
            <p><strong className="font-medium text-zinc-900">{STUDIO.name}</strong></p>
            <p>
              {STUDIO.address.street}<br />
              {STUDIO.address.neighborhood}<br />
              {STUDIO.address.city} — {STUDIO.address.state}<br />
              CEP {STUDIO.address.zip}<br />
              Brasil
            </p>
          </address>
        </div>
        <div>
          <h2 className="text-3xl font-serif text-zinc-900 mb-6">Briefing rápido</h2>
          <form className="space-y-4" aria-label="Formulário de contato">
            <div>
              <label htmlFor="nome" className="block text-xs font-medium text-zinc-700 uppercase tracking-widest mb-2">Nome</label>
              <input id="nome" name="nome" type="text" required className="w-full bg-zinc-50 border border-zinc-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-zinc-700 uppercase tracking-widest mb-2">E-mail</label>
              <input id="email" name="email" type="email" required className="w-full bg-zinc-50 border border-zinc-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            </div>
            <div>
              <label htmlFor="mensagem" className="block text-xs font-medium text-zinc-700 uppercase tracking-widest mb-2">Sobre o projeto</label>
              <textarea id="mensagem" name="mensagem" rows={5} required className="w-full bg-zinc-50 border border-zinc-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            </div>
            <button type="submit" className="inline-flex items-center text-sm font-medium py-3 px-5 bg-zinc-900 text-zinc-50 rounded-full hover:bg-zinc-800 transition-colors">
              Enviar briefing
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
