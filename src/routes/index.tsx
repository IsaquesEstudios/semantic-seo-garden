import { Button, Heading, IndexLabel, MediaFrame } from "@/design-system/cozy-code-library-c3e513";
import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/data/services";
import { STUDIO } from "@/data/studio";
import heroWatch from "@/assets/hero-watch.webp";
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
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { title: "Isaques Estudios | Fotografia de produtos em SP" },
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


    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="break-words">
      {/* Hero */}
      <section aria-labelledby="hero-title" className="py-12 md:py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="min-w-0 lg:col-span-6">
            <IndexLabel tone="muted" className="mb-6">
              Fotografia de produtos · São Paulo
            </IndexLabel>
            <Heading as="h1" size="h1"
              id="hero-title"
             className="mb-8">
              Fotografia de produtos com precisão técnica
            </Heading>
            <p className="text-lg text-muted-foreground text-pretty mb-10 max-w-3xl">
              Imagens de alta performance para marcas que exigem rigor visual. Especializado em superfícies
              complexas — de metais automotivos à alta joalheria, gastronomia e e-commerce.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="sm"><Link
                to="/servicos"
              >
                Conhecer nossas especialidades
              </Link></Button>
              <Button asChild variant="secondary" size="sm"><Link
                to="/contato"
              >
                Solicitar orçamento
              </Link></Button>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <MediaFrame ratio="video" recording={false}><img
              src={heroWatch}
              alt="Fotografia profissional de relógio de luxo com iluminação cinematográfica em estúdio"
              width={1600}
              height={1000}
            /></MediaFrame>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section aria-labelledby="especialidades-title" className="py-24 bg-muted border-y border-border px-6">
        <div className="max-w-7xl mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <Heading as="h2" size="h2" id="especialidades-title">
              Especialidades de estúdio
            </Heading>
            <p className="text-sm text-muted-foreground max-w-3xl text-pretty">
              Domínio de iluminação controlada para diferentes categorias de produtos, e-commerce e editorial.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((service) => (
              <article key={service.slug} className="bg-background p-8 flex flex-col gap-8 group">
                <IndexLabel tone="muted">
                  {service.number} / {service.shortName}
                </IndexLabel>
                <MediaFrame ratio="portrait" recording={false}><img
                  src={specialtyImages[service.slug]}
                  alt={`Exemplo de ${service.name.toLowerCase()} realizada pelo ${STUDIO.name}`}
                  loading="lazy"
                  width={800}
                  height={1000}
                /></MediaFrame>
                <div className="space-y-3 flex-1">
                  <Heading as="h3" size="h4">{service.name}</Heading>
                  <p className="text-sm text-muted-foreground text-pretty">{service.hero}</p>
                </div>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="inline-flex items-center text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
                >
                  Ver detalhes de {service.shortName.toLowerCase()} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* E-E-A-T / Sobre */}
      <section aria-labelledby="autoridade-title" className="dark py-16 bg-carbon text-foreground px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
          <div className="flex-1">
            <Heading as="h2" size="h2" id="autoridade-title" className="mb-8">
              Mais de dez anos de rigor técnico em estúdio próprio
            </Heading>
            <div className="space-y-6 text-muted-foreground text-pretty max-w-3xl">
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
                <Link to="/sobre" className="underline underline-offset-4 text-offwhite hover:text-offwhite transition-colors">
                  Conheça mais sobre nossa história e processo →
                </Link>
              </p>
            </div>
          </div>
          <aside className="w-full md:flex-1 flex flex-col gap-4">
            <div className="p-6 border-l border-border">
              <span className="block text-3xl font-medium text-offwhite">500+</span>
              <IndexLabel tone="muted">Campanhas realizadas</IndexLabel>
            </div>
            <div className="p-6 border-l border-border">
              <span className="block text-3xl font-medium text-offwhite">120+</span>
              <IndexLabel tone="muted">Marcas atendidas</IndexLabel>
            </div>
            <div className="p-6 border-l border-border">
              <span className="block text-3xl font-medium text-offwhite">12k</span>
              <IndexLabel tone="muted">Pixels de resolução nativa</IndexLabel>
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
              <p className="text-xl font-sans text-foreground mb-6 text-pretty">
                "A precisão técnica e o olhar para as texturas dos materiais elevaram o patamar visual do nosso e-commerce.
                Um parceiro indispensável."
              </p>
              <cite className="not- flex items-center gap-3">
                <span className="text-sm font-medium text-foreground">Ricardo Mendes</span>
                <IndexLabel tone="muted">Diretor Criativo, Veloci Motors</IndexLabel>
              </cite>
            </blockquote>
            <blockquote className="relative">
              <p className="text-xl font-sans text-foreground mb-6 text-pretty">
                "Trabalho impecável em still life. Conseguiram captar a transparência e o brilho das gemas
                de forma única, sem pós-produção excessiva."
              </p>
              <cite className="not- flex items-center gap-3">
                <span className="text-sm font-medium text-foreground">Ana Clara Luz</span>
                <IndexLabel tone="muted">CEO, Aura Joias</IndexLabel>
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section aria-labelledby="cta-title" className="py-16 px-6 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <Heading as="h2" size="h2" id="cta-title" className="mb-12">
            Pronto para valorizar seu produto?
          </Heading>
          <Button asChild variant="secondary" size="sm"><Link
            to="/contato"
          >
            Solicitar orçamento técnico
            <span aria-hidden>→</span>
          </Link></Button>
        </div>
      </section>
    </main>
  );
}
