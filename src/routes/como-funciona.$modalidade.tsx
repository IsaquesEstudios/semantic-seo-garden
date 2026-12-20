import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  BotaoWhatsapp,
  Capa,
  Final,
  Imagem,
  Ir,
  NaoEncontrado,
  Passos,
  Perguntas,
} from "@/components/site/blocos";
import { getModalidade, modalidades } from "@/data/modalidades";
import { crumbsLd, seo, serviceLd } from "@/data/site";

const trilha = (nome: string, slug: string) => [
  { name: "Como funciona", path: "/como-funciona" },
  { name: nome, path: `/como-funciona/${slug}` },
];

export const Route = createFileRoute("/como-funciona/$modalidade")({
  loader: ({ params }) => {
    const m = getModalidade(params.modalidade);
    if (!m) throw notFound();
    return { m };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { m } = loaderData;
    const path = `/como-funciona/${m.slug}`;
    return seo({
      title: m.metaTitle,
      description: m.metaDescription,
      path,
      ld: [serviceLd(m.h1, m.metaDescription, path), crumbsLd(trilha(m.nome, m.slug))],
    });
  },
  component: Pagina,
  notFoundComponent: () => <NaoEncontrado />,
});

function Pagina() {
  const { m } = Route.useLoaderData();
  const mensagem = `Olá! Quero um orçamento na opção: ${m.nome.toLowerCase()}.`;
  return (
    <main id="conteudo">
      <Capa
        titulo={m.h1}
        lide={m.resumo}
        trilha={trilha(m.nome, m.slug)}
        cor={m.cor}
        imagem={m.imagem}
      >
        <BotaoWhatsapp className="claro" texto={mensagem} />
      </Capa>
      <section className="secao medida duas" aria-label="Quando escolher">
        <div className="prosa">
          <h2 style={{ marginTop: 0 }}>Quando vale a pena</h2>
          {m.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="prosa">
          <h2 style={{ marginTop: 0 }}>Indicado para</h2>
          <ul>
            {m.indicado.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="resposta">{m.custos}</p>
        </div>
      </section>
      <section className="secao medida" aria-labelledby="passos">
        <div className="passos-in">
          <div>
            <div className="abre">
              <h2 id="passos">Passo a passo</h2>
            </div>
            <Passos itens={m.passos} />
          </div>
          <div className="passos-foto">
            <Imagem id="cartela" sizes="(width < 48rem) 92vw, 500px" />
          </div>
        </div>
      </section>
      <Perguntas itens={m.faq} />
      <section className="secao medida" aria-labelledby="outras">
        <div className="abre">
          <h2 id="outras">Compare com as outras opções</h2>
        </div>
        <ul className="cartoes dois">
          {modalidades
            .filter((o) => o.slug !== m.slug)
            .map((o) => (
              <li key={o.slug}>
                <Ir href={`/como-funciona/${o.slug}`} className="cartao">
                  <h3>{o.nome}</h3>
                  <p>{o.resumo}</p>
                </Ir>
              </li>
            ))}
        </ul>
      </section>
      <Final cor={m.cor === "bordo" ? "marinho" : "bordo"} mensagem={mensagem} />
    </main>
  );
}
