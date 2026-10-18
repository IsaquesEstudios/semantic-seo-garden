import { Field, Input, Textarea, Button, Heading, IndexLabel } from "@/design-system/cozy-code-library-c3e513";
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
    <main className="break-words px-6">
      <section aria-labelledby="contato-title" className="py-24 md:py-32 max-w-7xl mx-auto">
        <IndexLabel tone="muted" className="mb-6">Contato</IndexLabel>
        <Heading as="h1" size="h1" id="contato-title" className="mb-8 max-w-3xl">
          Fale com o estúdio
        </Heading>
        <p className="text-lg text-muted-foreground max-w-3xl text-pretty">
          Conte sobre seu projeto: tipo de produto, volume, prazo e canais de uso. Respondemos em até um dia útil.
        </p>
      </section>

      <section aria-labelledby="formas-title" className="pb-16 max-w-7xl mx-auto">
        <h2 id="formas-title" className="sr-only">Formas de contato</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          <article className="bg-background p-8">
            <Heading as="h3" size="h6" className="mb-3">E-mail</Heading>
            <a href={`mailto:${STUDIO.email}`} className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors">
              {STUDIO.email}
            </a>
          </article>
          <article className="bg-background p-8">
            <Heading as="h3" size="h6" className="mb-3">Telefone</Heading>
            <a href={STUDIO.phoneHref} className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors">
              {STUDIO.phone}
            </a>
          </article>
          <article className="bg-background p-8">
            <Heading as="h3" size="h6" className="mb-3">Horário</Heading>
            <p className="text-lg font-medium text-foreground">{STUDIO.hours}</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="endereco-title" className="py-16 max-w-7xl mx-auto border-t border-border grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <Heading as="h2" size="h2" id="endereco-title" className="mb-6">Localização do estúdio</Heading>
          <address className="not- text-foreground space-y-2">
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
          <Heading as="h2" size="h2" className="mb-6">Briefing rápido</Heading>
          <form className="space-y-4" aria-label="Formulário de contato">
            <div>
              <Field label="Nome" htmlFor="nome"><Input id="nome" name="nome" type="text" required  /></Field>
            </div>
            <div>
              <Field label="E-mail" htmlFor="email"><Input id="email" name="email" type="email" required  /></Field>
            </div>
            <div>
              <Field label="Sobre o projeto" htmlFor="mensagem"><Textarea id="mensagem" name="mensagem" rows={5} required  /></Field>
            </div>
            <Button variant="secondary" type="submit">
              Enviar briefing
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
}
