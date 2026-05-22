import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/data/services";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/servicos/")({
  head: () => ({
    meta: [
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
    <main className="px-6">
      <section aria-labelledby="servicos-title" className="py-24 md:py-32 max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">Especialidades</p>
        <h1
          id="servicos-title"
          className="text-5xl md:text-6xl font-serif italic text-zinc-900 leading-none text-balance mb-8 max-w-[20ch]"
        >
          Serviços de fotografia profissional de produtos
        </h1>
        <p className="text-lg text-zinc-600 max-w-[55ch] text-pretty">
          Cada categoria exige luz, lente e tratamento próprios. Conheça as seis especialidades do estúdio e escolha
          a que melhor atende ao seu produto.
        </p>
      </section>

      <section aria-labelledby="lista-servicos-title" className="pb-24 max-w-7xl mx-auto">
        <h2 id="lista-servicos-title" className="sr-only">Lista de serviços oferecidos</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-950/5 ring-1 ring-zinc-950/5 list-none">
          {services.map((service) => (
            <li key={service.slug}>
              <article className="bg-zinc-50 p-10 h-full flex flex-col gap-6">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-400">
                  {service.number} / {service.shortName}
                </span>
                <h3 className="font-serif italic text-3xl text-zinc-900">{service.name}</h3>
                <p className="text-zinc-600 text-pretty flex-1">{service.hero}</p>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="inline-flex items-center text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors mt-auto"
                >
                  Conheça nosso serviço de {service.shortName.toLowerCase()} →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16 max-w-7xl mx-auto text-center border-t border-zinc-950/5">
        <h2 className="text-3xl md:text-4xl font-serif italic text-zinc-900 mb-8">
          Não encontrou a categoria do seu produto?
        </h2>
        <p className="text-zinc-600 mb-8 max-w-[50ch] mx-auto">
          Fale com o estúdio — atendemos categorias específicas sob demanda.
        </p>
        <Link
          to="/contato"
          className="inline-flex items-center text-sm font-medium py-3 px-5 bg-zinc-900 text-zinc-50 rounded-full hover:bg-zinc-800 transition-colors"
        >
          Solicitar orçamento personalizado
        </Link>
      </section>
    </main>
  );
}
