import { createFileRoute, Link } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: `Sobre o ${STUDIO.name} — Estúdio de fotografia de produtos em São Paulo` },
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
    <main className="px-6">
      <section aria-labelledby="sobre-title" className="py-24 md:py-32 max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">Sobre o estúdio</p>
        <h1 id="sobre-title" className="text-5xl md:text-6xl font-serif italic text-zinc-900 leading-none text-balance mb-10">
          Fotografia de produtos como ofício técnico
        </h1>
        <div className="space-y-6 text-lg text-zinc-700 text-pretty">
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

      <section aria-labelledby="experiencia-title" className="py-16 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="experiencia-title" className="text-3xl font-serif text-zinc-900 mb-10">Experiência</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">Mais de uma década em estúdio</h3>
            <p className="text-zinc-600 text-pretty">
              Atendemos marcas nacionais e internacionais desde 2013, com mais de 500 campanhas entregues nos segmentos
              automotivo, joalheria, gastronomia e e-commerce.
            </p>
          </article>
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">Equipe multidisciplinar</h3>
            <p className="text-zinc-600 text-pretty">
              Fotógrafos, técnicos de iluminação, food stylists e finalizadores trabalham em conjunto em cada projeto,
              garantindo execução fim a fim no próprio estúdio.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="especialidade-title" className="py-16 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="especialidade-title" className="text-3xl font-serif text-zinc-900 mb-10">Especialidade técnica</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">Equipamento médio formato</h3>
            <p className="text-zinc-600 text-pretty">
              Operamos com sistemas Phase One e Hasselblad para máxima resolução e fidelidade cromática, ideais para
              impressão de grandes formatos e edição em alto detalhe.
            </p>
          </article>
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">Calibração cromática</h3>
            <p className="text-zinc-600 text-pretty">
              Fluxo de trabalho com calibração em espaço ProPhoto, referência Pantone e provas físicas quando necessário.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="autoridade-title" className="py-16 max-w-7xl mx-auto border-t border-zinc-950/5">
        <h2 id="autoridade-title" className="text-3xl font-serif text-zinc-900 mb-10">Autoridade e confiança</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">Clientes que confiaram</h3>
            <p className="text-zinc-600 text-pretty">
              Trabalhamos com marcas de moda, beleza, gastronomia e joalheria, além de agências de publicidade e
              holdings nacionais.
            </p>
          </article>
          <article>
            <h3 className="text-lg font-medium text-zinc-900 mb-3">Protocolos de segurança</h3>
            <p className="text-zinc-600 text-pretty">
              Para peças de alto valor (joias, relógios), oferecemos seguro de responsabilidade e protocolos de
              segurança no estúdio e em locação.
            </p>
          </article>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto text-center border-t border-zinc-950/5">
        <h2 className="text-3xl md:text-4xl font-serif italic text-zinc-900 mb-8">Vamos conversar sobre seu projeto?</h2>
        <Link
          to="/contato"
          className="inline-flex items-center text-sm font-medium py-3 px-5 bg-zinc-900 text-zinc-50 rounded-full hover:bg-zinc-800 transition-colors"
        >
          Entrar em contato com o estúdio
        </Link>
      </section>
    </main>
  );
}
