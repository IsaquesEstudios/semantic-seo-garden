import { StudioFigure } from "@/components/studio-figure";
import { Button, Heading, Label } from "@/design-system/photoestudio-2b65f8";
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
      <section aria-labelledby="hero-title" className="py-gutter md:py-gutter px-gutter">
        <div className="site-width mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="min-w-0 lg:col-span-7">
            <Label tone="muted" className="mb-gutter">
              Fotografia de produtos · São Paulo
            </Label>
            <Heading as="h1" size="h1"
              id="hero-title"
             className="mb-gutter">
              Fotografia de produtos com precisão técnica
            </Heading>
          </div>
          <div className="min-w-0 lg:col-span-5 lg:self-end">
            <p className="text-body text-muted-foreground text-pretty mb-gutter">
              Imagens de alta performance para marcas que exigem rigor visual. Especializado em superfícies
              complexas — de metais automotivos à alta joalheria, gastronomia e e-commerce.
            </p>
            <div className="flex flex-wrap gap-gutter">
              <Button asChild variant="outline" size="sm"><Link
                to="/servicos"
              >
                Conhecer nossas especialidades
              </Link></Button>
              <Button asChild variant="outline" size="sm"><Link
                to="/contato"
              >
                Solicitar orçamento
              </Link></Button>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-12">
            <StudioFigure ratio="landscape" src={heroWatch}
              alt="Fotografia profissional de relógio de luxo com iluminação cinematográfica em estúdio"
              width={1600}
              height={1000} loading="eager" fetchPriority="high" decoding="async" />
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section aria-labelledby="especialidades-title" className="py-section bg-muted border-y border-border px-gutter">
        <div className="site-width mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-gutter gap-gutter">
            <Heading as="h2" size="h2" id="especialidades-title">
              Especialidades de estúdio
            </Heading>
            <p className="text-small text-muted-foreground text-pretty">
              Domínio de iluminação controlada para diferentes categorias de produtos, e-commerce e editorial.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter bg-border">
            {services.map((service) => (
              <article key={service.slug} className="bg-background p-gutter flex flex-col gap-gutter group">
                <Label tone="muted">
                  {service.number} / {service.shortName}
                </Label>
                <StudioFigure ratio="portrait" src={specialtyImages[service.slug]}
                  alt={`Exemplo de ${service.name.toLowerCase()} realizada pelo ${STUDIO.name}`}
                  loading="lazy"
                  width={800}
                  height={1000} />
                <div className="space-y-gutter flex-1">
                  <Heading as="h3" size="h3">{service.name}</Heading>
                  <p className="text-small text-muted-foreground text-pretty">{service.hero}</p>
                </div>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="inline-flex items-center text-small font-medium text-foreground hover:text-muted-foreground transition-colors"
                >
                  Ver detalhes de {service.shortName.toLowerCase()} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* E-E-A-T / Sobre */}
      <section aria-labelledby="autoridade-title" className="dark py-gutter bg-background text-foreground px-gutter">
        <div className="site-width mx-auto flex flex-col md:flex-row gap-gutter">
          <div className="flex-1">
            <Heading as="h2" size="h2" id="autoridade-title" className="mb-gutter">
              Mais de dez anos de rigor técnico em estúdio próprio
            </Heading>
            <div className="space-y-gutter text-muted-foreground text-pretty">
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
                <Link to="/sobre" className="underline underline-offset-4 text-foreground hover:text-foreground transition-colors">
                  Conheça mais sobre nossa história e processo →
                </Link>
              </p>
            </div>
          </div>
          <aside className="w-full md:flex-1 flex flex-col gap-gutter">
            <div className="p-gutter border-l border-border">
              <span className="block text-h2 font-medium text-foreground">500+</span>
              <Label tone="muted">Campanhas realizadas</Label>
            </div>
            <div className="p-gutter border-l border-border">
              <span className="block text-h2 font-medium text-foreground">120+</span>
              <Label tone="muted">Marcas atendidas</Label>
            </div>
            <div className="p-gutter border-l border-border">
              <span className="block text-h2 font-medium text-foreground">12k</span>
              <Label tone="muted">Pixels de resolução nativa</Label>
            </div>
          </aside>
        </div>
      </section>

      {/* Depoimentos */}
      <section aria-labelledby="depoimentos-title" className="py-section px-gutter">
        <div className="site-width mx-auto">
          <h2 id="depoimentos-title" className="sr-only">Depoimentos de clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <blockquote className="relative">
              <p className="text-h3 font-sans text-foreground mb-gutter text-pretty">
                "A precisão técnica e o olhar para as texturas dos materiais elevaram o patamar visual do nosso e-commerce.
                Um parceiro indispensável."
              </p>
              <cite className="not-italic flex items-center gap-gutter">
                <span className="text-small font-medium text-foreground">Ricardo Mendes</span>
                <Label tone="muted">Diretor Criativo, Veloci Motors</Label>
              </cite>
            </blockquote>
            <blockquote className="relative">
              <p className="text-h3 font-sans text-foreground mb-gutter text-pretty">
                "Trabalho impecável em still life. Conseguiram captar a transparência e o brilho das gemas
                de forma única, sem pós-produção excessiva."
              </p>
              <cite className="not-italic flex items-center gap-gutter">
                <span className="text-small font-medium text-foreground">Ana Clara Luz</span>
                <Label tone="muted">CEO, Aura Joias</Label>
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section aria-labelledby="cta-title" className="py-gutter px-gutter bg-background border-t border-border">
        <div className="site-width mx-auto text-center">
          <Heading as="h2" size="h2" id="cta-title" className="mb-gutter">
            Pronto para valorizar seu produto?
          </Heading>
          <Button asChild variant="outline" size="sm"><Link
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
