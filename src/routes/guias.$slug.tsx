import { createFileRoute, notFound } from "@tanstack/react-router";
import { Capa, Final, Ir, NaoEncontrado } from "@/components/site/blocos";
import { getGuia, guias } from "@/data/guias";
import { BUSINESS_ID, abs, crumbsLd, seo } from "@/data/site";

const trilha = (nome: string, slug: string) => [
  { name: "Guias", path: "/guias" },
  { name: nome, path: `/guias/${slug}` },
];

export const Route = createFileRoute("/guias/$slug")({
  loader: ({ params }) => {
    const g = getGuia(params.slug);
    if (!g) throw notFound();
    return { g };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { g } = loaderData;
    const path = `/guias/${g.slug}`;
    return seo({
      title: g.metaTitle,
      description: g.metaDescription,
      path,
      type: "article",
      ld: [
        crumbsLd(trilha(g.titulo, g.slug)),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.titulo,
          description: g.metaDescription,
          datePublished: g.data,
          dateModified: g.data,
          inLanguage: "pt-BR",
          mainEntityOfPage: abs(path),
          image: abs("/og.jpg"),
          author: { "@id": BUSINESS_ID },
          publisher: { "@id": BUSINESS_ID },
        },
      ],
    });
  },
  component: Pagina,
  notFoundComponent: () => <NaoEncontrado titulo="Guia não encontrado" />,
});

function Pagina() {
  const { g } = Route.useLoaderData();
  return (
    <main id="conteudo">
      <article>
        <Capa
          titulo={g.titulo}
          lide={g.metaDescription}
          trilha={trilha(g.titulo, g.slug)}
          cor="marinho"
          imagem={g.imagem}
        />
        <div className="secao medida">
          <div className="prosa">
            <p className="resposta">{g.resposta}</p>
            {g.secoes.map((s) => (
              <section key={s.t} className="prosa">
                <h2>{s.t}</h2>
                {s.p?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.lista && (
                  <ul>
                    {s.lista.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {g.fonte && (
              <p className="nota">
                Fonte das medidas:{" "}
                <a className="seta" href={g.fonte.url} target="_blank" rel="noopener">
                  {g.fonte.nome}
                </a>
                . As regras podem mudar.
              </p>
            )}
            <p className="nota">
              Publicado em <time dateTime={g.data}>{g.data.split("-").reverse().join("/")}</time>
            </p>
            <p>
              <Ir href={g.link.href} className="botao">
                {g.link.texto}
              </Ir>
            </p>
          </div>
        </div>
      </article>
      <nav className="secao medida" aria-labelledby="mais">
        <div className="abre">
          <h2 id="mais">Leia também</h2>
        </div>
        <ul className="cartoes dois">
          {guias
            .filter((o) => o.slug !== g.slug)
            .map((o) => (
              <li key={o.slug}>
                <Ir href={`/guias/${o.slug}`} className="cartao">
                  <h3>{o.titulo}</h3>
                </Ir>
              </li>
            ))}
        </ul>
      </nav>
      <Final cor="bordo" />
    </main>
  );
}
