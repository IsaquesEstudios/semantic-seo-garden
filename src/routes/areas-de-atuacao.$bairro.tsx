import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { BlocoRegiao } from "@/components/site/regiao";
import { BotaoWhatsapp, Capa, Final, Ir, NaoEncontrado } from "@/components/site/blocos";
import { areas, getArea, redirecionamentos } from "@/data/areas";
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
  const mensagem = `Olá! Quero um orçamento de fotografia de produtos ${a.em} de São Paulo.`;
  return (
    <main id="conteudo">
      <Capa titulo={a.h1} lide={a.lide} trilha={trilha(a.nome, a.slug)} cor={a.cor} imagem={a.slug}>
        <BotaoWhatsapp className="claro" texto={mensagem} />
      </Capa>
      {a.blocos.map((b, i) => (
        <BlocoRegiao key={b.titulo} bloco={b} id={`bloco-${i + 1}`} area={a} />
      ))}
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
        cor={a.cor === "marinho" ? "bordo" : "marinho"}
        titulo={a.final.titulo}
        texto={a.final.texto}
        mensagem={mensagem}
      />
    </main>
  );
}
