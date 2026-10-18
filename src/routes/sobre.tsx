import { Button, Heading, IndexLabel } from "@/design-system/cozy-code-library-c3e513";
import { createFileRoute, Link } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { title: "Sobre | Isaques Estudios — Fotografia de produtos" },
      {
        name: "description",
        content:
          "Conheça o estúdio nosso estúdio: mais de uma década de fotografia profissional de produtos em São Paulo, com equipamento Phase One e Hasselblad.",
      },
      { property: "og:title", content: `Sobre o ${STUDIO.name}` },
      {
        property: "og:description",
        content: "Estúdio de fotografia de produtos com mais de uma década de experiência em São Paulo.",
      },
      { property: "og:url", content: "/sobre" },
    ],
    links: [{ rel: "canonical", href: "/sobre" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="break-words px-6">
      <section aria-labelledby="sobre-title" className="py-24 md:py-32 max-w-7xl mx-auto">
        <IndexLabel tone="muted" className="mb-6">Sobre o estúdio</IndexLabel>
        <Heading as="h1" size="h1" id="sobre-title" className="mb-10">
          Fotografia de produtos como ofício técnico
        </Heading>
        <div className="space-y-6 text-lg text-foreground text-pretty">
          <p>
            O {STUDIO.name} é um estúdio independente sediado em {STUDIO.address.neighborhood}, {STUDIO.address.city}, dedicado
            exclusivamente à fotografia de produtos. Nossa atuação cobre desde campanhas publicitárias premium até produções
            em escala para e-commerce.
          </p>
          <p>
            Acreditamos que o produto é o protagonista — e que nosso papel é revelá-lo com a máxima fidelidade possível,
            usando luz controlada como ferramenta de precisão.
          </p>
        </div>
      </section>

      <section aria-labelledby="experiencia-title" className="py-16 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="experiencia-title" className="mb-10">Experiência</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <article>
            <Heading as="h3" size="h4" className="mb-3">Mais de uma década em estúdio</Heading>
            <p className="text-muted-foreground text-pretty">
              Atendemos marcas nacionais e internacionais desde 2013, com mais de 500 campanhas entregues nos segmentos
              automotivo, joalheria, gastronomia e e-commerce.
            </p>
          </article>
          <article>
            <Heading as="h3" size="h4" className="mb-3">Equipe multidisciplinar</Heading>
            <p className="text-muted-foreground text-pretty">
              Fotógrafos, técnicos de iluminação, food stylists e finalizadores trabalham em conjunto em cada projeto,
              garantindo execução fim a fim no próprio estúdio.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="especialidade-title" className="py-16 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="especialidade-title" className="mb-10">Especialidade técnica</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <article>
            <Heading as="h3" size="h4" className="mb-3">Equipamento médio formato</Heading>
            <p className="text-muted-foreground text-pretty">
              Operamos com sistemas Phase One e Hasselblad para máxima resolução e fidelidade cromática, ideais para
              impressão de grandes formatos e edição em alto detalhe.
            </p>
          </article>
          <article>
            <Heading as="h3" size="h4" className="mb-3">Calibração cromática</Heading>
            <p className="text-muted-foreground text-pretty">
              Fluxo de trabalho com calibração em espaço ProPhoto, referência Pantone e provas físicas quando necessário.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="autoridade-title" className="py-16 max-w-7xl mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="autoridade-title" className="mb-10">Autoridade e confiança</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <article>
            <Heading as="h3" size="h4" className="mb-3">Clientes que confiaram</Heading>
            <p className="text-muted-foreground text-pretty">
              Trabalhamos com marcas de moda, beleza, gastronomia e joalheria, além de agências de publicidade e
              holdings nacionais.
            </p>
          </article>
          <article>
            <Heading as="h3" size="h4" className="mb-3">Protocolos de segurança</Heading>
            <p className="text-muted-foreground text-pretty">
              Para peças de alto valor (joias, relógios), oferecemos seguro de responsabilidade e protocolos de
              segurança no estúdio e em locação.
            </p>
          </article>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto text-center border-t border-border">
        <Heading as="h2" size="h2" className="mb-8">Vamos conversar sobre seu projeto?</Heading>
        <Button asChild variant="secondary" size="sm"><Link
          to="/contato"
        >
          Entrar em contato com o estúdio
        </Link></Button>
      </section>
    </main>
  );
}
