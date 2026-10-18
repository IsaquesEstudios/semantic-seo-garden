import products from "@/assets/specialty-products.webp";
import still from "@/assets/specialty-still.webp";
import { EditorialHeading as Heading } from "@/components/editorial-heading";
import { EditorialCover } from "@/components/editorial-cover";
import { Field, Input, Textarea, Button, Label } from "@/design-system/photoestudio-2b65f8";
import { createFileRoute } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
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
    <main className="editorial-page break-words px-gutter">
      <EditorialCover id="contato-title" title="Fale com o estúdio" label="Isaques Estúdios / Contato"
        images={[{ src: products, alt: "Fotografia publicitária de produtos com iluminação de estúdio" }, { src: still, alt: "Composição de produtos para uma produção editorial" }]} />
      <section aria-label="Seu projeto" className="py-gutter site-width mx-auto">
        <p className="text-body text-muted-foreground text-pretty">
          Conte sobre seu projeto: tipo de produto, volume, prazo e canais de uso. Respondemos em até um dia útil.
        </p>
      </section>

      <section aria-labelledby="formas-title" className="pb-gutter site-width mx-auto">
        <h2 id="formas-title" className="sr-only">Formas de contato</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <article className="border-t border-border py-gutter">
            <Heading as="h3" size="h3" className="mb-gutter">E-mail</Heading>
            <a href={`mailto:${STUDIO.email}`} className="text-body font-medium text-foreground hover:text-muted-foreground transition-colors">
              {STUDIO.email}
            </a>
          </article>
          <article className="border-t border-border py-gutter">
            <Heading as="h3" size="h3" className="mb-gutter">Telefone</Heading>
            <a href={STUDIO.phoneHref} className="text-body font-medium text-foreground hover:text-muted-foreground transition-colors">
              {STUDIO.phone}
            </a>
          </article>
          <article className="border-t border-border py-gutter">
            <Heading as="h3" size="h3" className="mb-gutter">Horário</Heading>
            <p className="text-body font-medium text-foreground">{STUDIO.hours}</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="endereco-title" className="py-gutter site-width mx-auto border-t border-border grid grid-cols-1 md:grid-cols-2 gap-gutter">
        <div>
          <Heading as="h2" size="h2" id="endereco-title" className="mb-gutter">Localização do estúdio</Heading>
          <address className="not-italic text-foreground space-y-gutter">
            <p><strong className="font-medium text-foreground">{STUDIO.name}</strong></p>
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
          <Heading as="h2" size="h2" className="mb-gutter">Briefing rápido</Heading>
          <form className="space-y-gutter" aria-label="Formulário de contato">
            <div>
              <Field label="Nome" htmlFor="nome"><Input id="nome" name="nome" type="text" required  /></Field>
            </div>
            <div>
              <Field label="E-mail" htmlFor="email"><Input id="email" name="email" type="email" required  /></Field>
            </div>
            <div>
              <Field label="Sobre o projeto" htmlFor="mensagem"><Textarea id="mensagem" name="mensagem" rows={5} required  /></Field>
            </div>
            <Button variant="outline" type="submit">
              Enviar briefing
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
}
