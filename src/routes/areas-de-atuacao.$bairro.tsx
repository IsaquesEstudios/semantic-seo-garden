import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Ir, NaoEncontrado, Perguntas } from "@/components/site/blocos";
import { areas, getArea, redirecionamentos } from "@/data/areas";
import { getModalidade } from "@/data/modalidades";
import { getService } from "@/data/services";
import { crumbsLd, seo, serviceLd } from "@/data/site";

const trilha = (nome: string, slug: string) => [
  { name: "Regiões", path: "/areas-de-atuacao" },
  { name: nome, path: `/areas-de-atuacao/${slug}` },
];

export const Route = createFileRoute("/areas-de-atuacao/$bairro")({
  loader: ({ params }) => {
    const destino = redirecionamentos[params.bairro];
    if (destino)
      throw redirect({
        to: "/areas-de-atuacao/$bairro",
        params: { bairro: destino },
        statusCode: 301,
      });
    const area = getArea(params.bairro);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { area: a } = loaderData;
    const path = `/areas-de-atuacao/${a.slug}`;
    return seo({
      title: a.metaTitle,
      description: a.metaDescription,
      path,
      ld: [
        serviceLd(`Fotografia de produtos ${a.em} de São Paulo`, a.metaDescription, path, {
          "@type": "Place",
          name: `${a.nome}, São Paulo, SP`,
        }),
        crumbsLd(trilha(a.nome, a.slug)),
      ],
    });
  },
  component: Pagina,
  notFoundComponent: () => <NaoEncontrado titulo="Região não encontrada" />,
});

function Pagina() {
  const { area: a } = Route.useLoaderData();
  const m = getModalidade(a.modalidade)!;
  const mensagem = `Olá! Quero um orçamento de fotografia de produtos ${a.em} de São Paulo.`;
  return (
    <main id="conteudo">
      <Capa
        titulo={`Fotógrafo de produtos ${a.em} de São Paulo`}
        lide={a.resumo}
        trilha={trilha(a.nome, a.slug)}
        cor={a.slug === "zona-sul" || a.slug === "zona-norte" ? "marinho" : "bordo"}
        imagem={a.slug}
      >
        <BotaoWhatsapp className="claro" texto={mensagem} />
      </Capa>
      <section className="secao medida duas" aria-labelledby="regiao">
        <div className="prosa">
          <h2 id="regiao" style={{ marginTop: 0 }}>
            O que fotografamos por aqui
          </h2>
          {a.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="prosa">
          <h2 style={{ marginTop: 0 }}>Bairros atendidos</h2>
          <div className="bairros" role="list">
            {a.bairros.map((b) => (
              <span key={b} role="listitem">
                {b}
              </span>
            ))}
          </div>
          <p className="nota">Seu bairro não está na lista? Atendemos também os vizinhos.</p>
        </div>
      </section>
      <section className="secao medida" aria-labelledby="polos">
        <div className="abre">
          <h2 id="polos">Cada polo pede uma foto diferente</h2>
        </div>
        <ul className="cartoes dois">
          {a.polos.map((p) => (
            <li key={p.t}>
              <div className="cartao">
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="secao medida" aria-labelledby="logistica">
        <div className="escura">
          <div className="abre" style={{ marginBottom: "1.75rem" }}>
            <h2 id="logistica">Como organizamos o atendimento</h2>
            {a.logistica.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <div className="botoes">
            <Ir href={`/como-funciona/${m.slug}`} className="botao claro">
              {m.nome}: ver detalhes
            </Ir>
            <Ir href="/como-funciona" className="botao linha">
              Comparar as três opções
            </Ir>
          </div>
        </div>
      </section>
      <section className="secao medida" aria-labelledby="pedidos">
        <div className="abre">
          <h2 id="pedidos">Serviços indicados para a região</h2>
        </div>
        <ul className="cartoes">
          {a.servicos
            .map((x) => getService(x)!)
            .map((s) => (
              <li key={s.slug}>
                <Ir href={`/servicos/${s.slug}`} className="cartao">
                  <h3>{s.nome}</h3>
                  <p>{s.resumo}</p>
                </Ir>
              </li>
            ))}
        </ul>
      </section>
      <Perguntas itens={a.faq} titulo={`Dúvidas sobre o atendimento ${a.em}`} />
      <nav className="secao medida" aria-label="Outras regiões">
        <p>
          Outras regiões:{" "}
          {areas
            .filter((o) => o.slug !== a.slug)
            .map((o, i) => (
              <span key={o.slug}>
                {i > 0 && ", "}
                <Ir href={`/areas-de-atuacao/${o.slug}`} className="seta">
                  {o.nome}
                </Ir>
              </span>
            ))}
        </p>
      </nav>
      <Final
        cor={a.slug === "zona-sul" || a.slug === "zona-norte" ? "bordo" : "marinho"}
        titulo={`Vende ${a.em}? Vamos conversar.`}
        mensagem={mensagem}
      />
    </main>
  );
}
