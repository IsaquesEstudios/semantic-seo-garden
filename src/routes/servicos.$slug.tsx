import { createFileRoute, notFound } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Ir, NaoEncontrado, Perguntas } from "@/components/site/blocos";
import { getModalidade } from "@/data/modalidades";
import { getService } from "@/data/services";
import { crumbsLd, seo, serviceLd } from "@/data/site";

const trilha = (nome: string, slug: string) => [
  { name: "Serviços", path: "/servicos" },
  { name: nome, path: `/servicos/${slug}` },
];

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { service: s } = loaderData;
    const path = `/servicos/${s.slug}`;
    return seo({
      title: s.metaTitle,
      description: s.metaDescription,
      path,
      ld: [serviceLd(s.h1, s.metaDescription, path), crumbsLd(trilha(s.nome, s.slug))],
    });
  },
  component: Pagina,
  notFoundComponent: () => <NaoEncontrado titulo="Serviço não encontrado" />,
});

function Pagina() {
  const { service: s } = Route.useLoaderData();
  const m = getModalidade(s.modalidade)!;
  const outros = s.relacionados.map((r) => getService(r)!);
  const mensagem = `Olá! Quero um orçamento de fotografia: ${s.nome.toLowerCase()}.`;
  return (
    <main id="conteudo">
      <Capa
        titulo={s.h1}
        lide={s.resumo}
        trilha={trilha(s.nome, s.slug)}
        cor={s.cor}
        imagem={s.imagem}
      >
        <BotaoWhatsapp className="claro" texto={mensagem} />
      </Capa>

      <section className="secao medida duas" aria-labelledby="sobre">
        <div className="prosa">
          <h2 id="sobre" style={{ marginTop: 0 }}>
            O que faz diferença nessa foto
          </h2>
          {s.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="prosa">
          <h2 style={{ marginTop: 0 }}>Onde usar as imagens</h2>
          <ul>
            {s.usos.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p>
            <Ir href="/portfolio" className="seta">
              Ver trabalhos feitos por nós
            </Ir>
          </p>
        </div>
      </section>

      <section className="secao medida" aria-labelledby="cuidados">
        <div className="abre">
          <h2 id="cuidados">Nossos cuidados</h2>
        </div>
        <ul className="cartoes dois">
          {s.cuidados.map((c) => (
            <li key={c.t}>
              <div className="cartao">
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="secao medida" aria-labelledby="atendimento">
        <div className="escura">
          <div className="abre" style={{ marginBottom: "1.75rem" }}>
            <h2 id="atendimento">Atendimento indicado: {m.nome.toLowerCase()}</h2>
            <p>{s.porque}</p>
          </div>
          <div className="botoes">
            <Ir href={`/como-funciona/${m.slug}`} className="botao claro">
              Ver o passo a passo
            </Ir>
            <Ir href="/como-funciona" className="botao linha">
              Comparar as três opções
            </Ir>
          </div>
        </div>
      </section>

      <Perguntas itens={s.faq} />

      <section className="secao medida" aria-labelledby="outros">
        <div className="abre">
          <h2 id="outros">Serviços relacionados</h2>
        </div>
        <ul className="cartoes">
          {outros.map((o) => (
            <li key={o.slug}>
              <Ir href={`/servicos/${o.slug}`} className="cartao">
                <h3>{o.nome}</h3>
                <p>{o.resumo}</p>
              </Ir>
            </li>
          ))}
        </ul>
      </section>
      <Final cor={s.cor === "bordo" ? "marinho" : "bordo"} mensagem={mensagem} />
    </main>
  );
}
