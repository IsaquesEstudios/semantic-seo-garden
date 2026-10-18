import still from "@/assets/specialty-still.webp";
import products from "@/assets/specialty-products.webp";
import { EditorialHeading as Heading } from "@/components/editorial-heading";
import { EditorialCover } from "@/components/editorial-cover";
import { Button, Label } from "@/design-system/photoestudio-2b65f8";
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
          "Conheça o Isaques Estúdios: fotografia de produtos em São Paulo, em estúdios alugados e com envio de peças. Converse sobre sua produção.",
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
    <main className="editorial-page break-words px-gutter">
      <EditorialCover id="sobre-title" title="Fotografia de produtos como ofício técnico" label="Isaques Estúdios / Sobre o estúdio"
        images={[{ src: still, alt: "Composição still life com luz e texturas cuidadosamente dirigidas" }, { src: products, alt: "Produção fotográfica de produto no Isaques Estúdios" }]} />
      <section aria-label="Sobre o estúdio" className="editorial-about-intro py-section site-width mx-auto">
        <div className="space-y-gutter text-body text-foreground text-pretty">
          <p>
            O {STUDIO.name} é uma produção independente de fotografia de produtos em {STUDIO.address.city}.
            Trabalhamos em estúdios alugados, selecionados conforme cada projeto, desde campanhas publicitárias até
            produções para e-commerce. Também recebemos produtos enviados pelo cliente e finalizamos o serviço após sua aprovação das fotos.
          </p>
          <p>
            Acreditamos que o produto é o protagonista — e que nosso papel é revelá-lo com a máxima fidelidade possível,
            usando luz controlada como ferramenta de precisão.
          </p>
        </div>
      </section>

      <section aria-labelledby="experiencia-title" className="py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="experiencia-title" className="mb-gutter">Experiência</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">Mais de uma década em estúdio</Heading>
            <p className="text-muted-foreground text-pretty">
              Atendemos marcas nacionais e internacionais desde 2013, com mais de 500 campanhas entregues nos segmentos
              automotivo, joalheria, gastronomia e e-commerce.
            </p>
          </article>
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">Equipe multidisciplinar</Heading>
            <p className="text-muted-foreground text-pretty">
              Fotógrafos, técnicos de iluminação, food stylists e finalizadores trabalham em conjunto em cada projeto,
              com produção em estúdios alugados adequados às necessidades de cada projeto.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="especialidade-title" className="py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="especialidade-title" className="mb-gutter">Especialidade técnica</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">Equipamento médio formato</Heading>
            <p className="text-muted-foreground text-pretty">
              Operamos com sistemas Phase One e Hasselblad para máxima resolução e fidelidade cromática, ideais para
              impressão de grandes formatos e edição em alto detalhe.
            </p>
          </article>
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">Calibração cromática</Heading>
            <p className="text-muted-foreground text-pretty">
              Fluxo de trabalho com calibração em espaço ProPhoto, referência Pantone e provas físicas quando necessário.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="autoridade-title" className="py-gutter site-width mx-auto border-t border-border">
        <Heading as="h2" size="h2" id="autoridade-title" className="mb-gutter">Autoridade e confiança</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">Clientes que confiaram</Heading>
            <p className="text-muted-foreground text-pretty">
              Trabalhamos com marcas de moda, beleza, gastronomia e joalheria, além de agências de publicidade e
              holdings nacionais.
            </p>
          </article>
          <article>
            <Heading as="h3" size="h3" className="mb-gutter">Protocolos de segurança</Heading>
            <p className="text-muted-foreground text-pretty">
              Para peças de alto valor (joias, relógios), oferecemos seguro de responsabilidade e protocolos de
              segurança no estúdio e em locação.
            </p>
          </article>
        </div>
      </section>

      <section className="py-section site-width mx-auto text-center border-t border-border">
        <Heading as="h2" size="h2" className="mb-gutter">Vamos conversar sobre seu projeto?</Heading>
        <Button asChild variant="outline" size="sm"><Link
          to="/contato"
        >
          Entrar em contato com o estúdio
        </Link></Button>
      </section>
    </main>
  );
}
