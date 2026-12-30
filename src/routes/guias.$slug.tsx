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
      ...(g.capa ? { imagem: g.capa.src } : {}),
      ld: [
        crumbsLd(trilha(g.titulo, g.slug)),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.titulo,
          description: g.metaDescription,
          datePublished: g.data,
          dateModified: g.atualizado ?? g.data,
          inLanguage: "pt-BR",
          mainEntityOfPage: abs(path),
          image: abs(g.capa?.src ?? "/og.jpg"),
          author: { "@id": BUSINESS_ID },
          publisher: { "@id": BUSINESS_ID },
        },
      ],
    });
  },
  component: Pagina,
  notFoundComponent: () => <NaoEncontrado titulo="Guia não encontrado" />,
});

/** Texto com links no formato [texto](endereço). Endereço de fora abre em outra aba. */
function Rico({ t }: { t: string }) {
  return (
    <>
      {t.split(/(\[[^\]]+\]\((?:https:\/\/|\/)[^)\s]+\))/).map((parte, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(parte);
        if (!link) return parte;
        const [, texto, href] = link as unknown as [string, string, string];
        return href.startsWith("/") ? (
          <a key={i} href={href}>
            {texto}
          </a>
        ) : (
          <a key={i} href={href} target="_blank" rel="noopener">
            {texto}
          </a>
        );
      })}
    </>
  );
}

function Tabela({ linhas: [cabeca = [], ...corpo] }: { linhas: string[][] }) {
  return (
    <div className="tabela-guia" role="region" aria-label="Tabela" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {cabeca.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {corpo.map((l, i) => (
            <tr key={i}>
              {l.map((c, n) => (
                <td key={n}>
                  <Rico t={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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
          {...(g.imagem ? { imagem: g.imagem } : {})}
        />
        {g.capa && (
          <div className="secao medida guia-capa">
            <img src={g.capa.src} alt={g.capa.alt} width={1344} height={756} fetchPriority="high" />
          </div>
        )}
        <div className="secao medida">
          <div className="prosa">
            {g.pronto ? (
              <>
                <div className="prosa" dangerouslySetInnerHTML={{ __html: g.pronto.abertura }} />
                {g.pronto.secoes.map((s) => (
                  <section key={s.id} id={s.id} className="prosa">
                    <h2>{s.titulo}</h2>
                    <div className="prosa" dangerouslySetInnerHTML={{ __html: s.html }} />
                  </section>
                ))}
              </>
            ) : (
              <p className="resposta">
                <Rico t={g.resposta} />
              </p>
            )}
            {g.secoes.map((s) => (
              <section key={s.t} className="prosa">
                <h2>{s.t}</h2>
                {s.p?.map((p) => (
                  <p key={p}>
                    <Rico t={p} />
                  </p>
                ))}
                {s.lista && (
                  <ul>
                    {s.lista.map((l) => (
                      <li key={l}>
                        <Rico t={l} />
                      </li>
                    ))}
                  </ul>
                )}
                {s.passos && (
                  <ol>
                    {s.passos.map((l) => (
                      <li key={l}>
                        <Rico t={l} />
                      </li>
                    ))}
                  </ol>
                )}
                {s.tabela && <Tabela linhas={s.tabela} />}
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
              {g.atualizado && (
                <>
                  {" "}
                  e atualizado em{" "}
                  <time dateTime={g.atualizado}>{g.atualizado.split("-").reverse().join("/")}</time>
                </>
              )}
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
