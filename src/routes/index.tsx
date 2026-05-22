import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/data/services";
import { STUDIO } from "@/data/studio";
import heroWatch from "@/assets/hero-watch.webp";
import portfolioSkincare from "@/assets/portfolio-skincare.webp";
import specMotos from "@/assets/specialty-motos.webp";
import specFood from "@/assets/specialty-food.webp";
import specEcom from "@/assets/specialty-ecommerce.webp";
import specProducts from "@/assets/specialty-products.webp";
import specJewelry from "@/assets/specialty-jewelry.webp";
import specStill from "@/assets/specialty-still.webp";

const specialtyImages: Record<string, string> = {
  "fotografo-de-motos": specMotos,
  "fotografo-de-comida": specFood,
  "fotografo-de-produtos-para-site": specEcom,
  "fotografo-de-produtos": specProducts,
  "fotografo-de-joias": specJewelry,
  "fotografo-still": specStill,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${STUDIO.name} | Fotografia profissional de produtos em São Paulo` },
      {
        name: "description",
        content:
          "Estúdio de fotografia de produtos em São Paulo. Motos, gastronomia, joias, still e e-commerce com precisão técnica e iluminação editorial.",
      },
      { property: "og:title", content: `${STUDIO.name} | Fotografia profissional de produtos` },
      {
        property: "og:description",
        content: "Estúdio de fotografia de produtos em São Paulo: motos, comida, joias, still e e-commerce.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroWatch },
      { name: "twitter:image", content: heroWatch },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">
              Fotografia de produtos · São Paulo
            </p>
            <h1
              id="hero-title"
              className="text-5xl md:text-7xl font-serif italic text-zinc-900 leading-none text-balance mb-8"
            >
              Fotografia de produtos com precisão técnica
            </h1>
            <p className="text-lg text-zinc-600 text-pretty mb-10 max-w-[48ch]">
              Imagens de alta performance para marcas que exigem rigor visual. Especializado em superfícies
              complexas — de metais automotivos à alta joalheria, gastronomia e e-commerce.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/servicos"
                className="inline-flex items-center text-sm font-medium py-3 px-5 bg-zinc-900 text-zinc-50 rounded-full ring-1 ring-zinc-900 hover:bg-zinc-800 transition-colors"
              >
                Conhecer nossas especialidades
              </Link>
              <Link
                to="/contato"
                className="inline-flex items-center text-sm font-medium py-3 px-5 border border-zinc-300 text-zinc-900 rounded-full hover:bg-zinc-100 transition-colors"
              >
                Solicitar orçamento
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src={heroWatch}
              alt="Fotografia profissional de relógio de luxo com iluminação cinematográfica em estúdio"
              width={1600}
              height={1000}
              className="w-full aspect-[16/10] object-cover rounded-2xl ring-1 ring-black/5"
            />
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section aria-labelledby="especialidades-title" className="py-24 bg-zinc-100/50 border-y border-zinc-950/5 px-6">
        <div className="max-w-7xl mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <h2 id="especialidades-title" className="text-3xl md:text-4xl font-serif text-zinc-900 leading-tight text-balance">
              Especialidades de estúdio
            </h2>
            <p className="text-sm text-zinc-500 max-w-[40ch] text-pretty">
              Domínio de iluminação controlada para diferentes categorias de produtos, e-commerce e editorial.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-950/5 ring-1 ring-zinc-950/5">
            {services.map((service) => (
              <article key={service.slug} className="bg-zinc-50 p-8 flex flex-col gap-8 group">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-400">
                  {service.number} / {service.shortName}
                </span>
                <img
                  src={specialtyImages[service.slug]}
                  alt={`Exemplo de ${service.name.toLowerCase()} realizada pelo ${STUDIO.name}`}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="w-full aspect-[4/5] object-cover rounded-xl ring-1 ring-black/5"
                />
                <div className="space-y-3 flex-1">
                  <h3 className="font-serif text-2xl italic text-zinc-900">{service.name}</h3>
                  <p className="text-sm text-zinc-600 text-pretty">{service.hero}</p>
                </div>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="inline-flex items-center text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors"
                >
                  Ver detalhes de {service.shortName.toLowerCase()} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Portfólio destaque */}
      <section aria-labelledby="trabalhos-title" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16">
            <h2 id="trabalhos-title" className="text-3xl md:text-4xl font-serif text-zinc-900 mb-4">
              Trabalhos recentes
            </h2>
            <div className="h-px w-24 bg-zinc-900" />
          </header>

          <div className="grid grid-cols-12 gap-6">
            <article className="col-span-12 md:col-span-8">
              <img
                src={heroWatch}
                alt="Case Chronos Watch Co.: relógio de luxo em campanha de lançamento global"
                loading="lazy"
                width={1600}
                height={1000}
                className="w-full aspect-[16/10] object-cover rounded-xl ring-1 ring-black/5"
              />
              <h3 className="mt-6 text-lg font-medium text-zinc-900">Case: Chronos Watch Co.</h3>
              <p className="mt-2 text-sm text-zinc-500 max-w-[55ch]">
                Campanha de lançamento global com foco em detalhes microscópicos de engenharia e iluminação cinematográfica.
              </p>
            </article>

            <article className="col-span-12 md:col-span-4 flex flex-col gap-6">
              <img
                src={portfolioSkincare}
                alt="Case Aurea Skincare: linha de produtos em fundo marmorizado"
                loading="lazy"
                width={800}
                height={800}
                className="w-full aspect-square object-cover rounded-xl ring-1 ring-black/5"
              />
              <h3 className="text-lg font-medium text-zinc-900">Case: Aurea Skincare</h3>
              <p className="text-sm text-zinc-500">
                Produção em escala para e-commerce e mídia paga, com 60 SKUs entregues em 10 dias úteis.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* E-E-A-T / Sobre */}
      <section aria-labelledby="autoridade-title" className="py-24 bg-zinc-900 text-zinc-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
          <div className="flex-1">
            <h2 id="autoridade-title" className="text-3xl md:text-4xl font-serif mb-8 text-balance">
              Mais de dez anos de rigor técnico em estúdio próprio
            </h2>
            <div className="space-y-6 text-zinc-400 text-pretty max-w-[55ch]">
              <p>
                Sediado em {STUDIO.address.neighborhood}, {STUDIO.address.city}, nosso estúdio é equipado com
                tecnologia de médio formato (Phase One e Hasselblad) e infraestrutura completa para atender
                demandas de alta escala para e-commerce e publicidade premium.
              </p>
              <p>
                A metodologia é orientada por fidelidade cromática e controle absoluto de reflexos —
                garantindo que o produto final seja idêntico à visão da marca, tanto em mídia digital quanto impressa.
              </p>
              <p>
                <Link to="/sobre" className="underline underline-offset-4 text-zinc-100 hover:text-white transition-colors">
                  Conheça mais sobre nossa história e processo →
                </Link>
              </p>
            </div>
          </div>
          <aside className="w-full md:w-1/3 flex flex-col gap-4">
            <div className="p-6 border-l border-zinc-700">
              <span className="block text-3xl font-medium text-zinc-50">500+</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500">Campanhas realizadas</span>
            </div>
            <div className="p-6 border-l border-zinc-700">
              <span className="block text-3xl font-medium text-zinc-50">120+</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500">Marcas atendidas</span>
            </div>
            <div className="p-6 border-l border-zinc-700">
              <span className="block text-3xl font-medium text-zinc-50">12k</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500">Pixels de resolução nativa</span>
            </div>
          </aside>
        </div>
      </section>

      {/* Depoimentos */}
      <section aria-labelledby="depoimentos-title" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 id="depoimentos-title" className="sr-only">Depoimentos de clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <blockquote className="relative">
              <p className="text-xl font-serif italic text-zinc-900 mb-6 text-pretty">
                "A precisão técnica e o olhar para as texturas dos materiais elevaram o patamar visual do nosso e-commerce.
                Um parceiro indispensável."
              </p>
              <cite className="not-italic flex items-center gap-3">
                <span className="text-sm font-medium text-zinc-900">Ricardo Mendes</span>
                <span className="text-xs text-zinc-400 uppercase tracking-tight">Diretor Criativo, Veloci Motors</span>
              </cite>
            </blockquote>
            <blockquote className="relative">
              <p className="text-xl font-serif italic text-zinc-900 mb-6 text-pretty">
                "Trabalho impecável em still life. Conseguiram captar a transparência e o brilho das gemas
                de forma única, sem pós-produção excessiva."
              </p>
              <cite className="not-italic flex items-center gap-3">
                <span className="text-sm font-medium text-zinc-900">Ana Clara Luz</span>
                <span className="text-xs text-zinc-400 uppercase tracking-tight">CEO, Aura Joias</span>
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section aria-labelledby="cta-title" className="py-32 px-6 bg-zinc-50 border-t border-zinc-950/5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 id="cta-title" className="text-4xl md:text-5xl font-serif italic text-zinc-900 mb-12 text-balance">
            Pronto para valorizar seu produto?
          </h2>
          <Link
            to="/contato"
            className="inline-flex items-center gap-3 text-sm font-medium py-4 px-6 bg-zinc-900 text-zinc-50 rounded-full ring-1 ring-zinc-900 hover:bg-zinc-800 transition-colors"
          >
            Solicitar orçamento técnico
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
