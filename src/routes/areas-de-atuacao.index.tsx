import { createFileRoute } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Ir } from "@/components/site/blocos";
import { areas } from "@/data/areas";
import { crumbsLd, seo } from "@/data/site";

const trilha = [{ name: "Regiões", path: "/areas-de-atuacao" }];

export const Route = createFileRoute("/areas-de-atuacao/")({
  head: () =>
    seo({
      title: "Fotógrafo de Produtos em Todas as Regiões de São Paulo",
      description:
        "Fotografia de produtos no Centro e nas zonas Leste, Oeste, Sul e Norte de São Paulo. Veja como funciona o atendimento na sua região e os bairros atendidos.",
      path: "/areas-de-atuacao",
      ld: [crumbsLd(trilha)],
    }),
  component: Pagina,
});

function Pagina() {
  return (
    <main id="conteudo">
      <Capa
        titulo="Fotografia de produtos em todas as regiões de São Paulo"
        lide="Vamos até a sua empresa, recebemos seus produtos ou buscamos um estúdio de locação perto de você."
        trilha={trilha}
        imagem="cidade"
      >
        <BotaoWhatsapp className="claro" />
      </Capa>
      <section className="secao medida" aria-label="Regiões atendidas">
        <div className="escura">
          <ul className="regioes">
            {areas.map((a) => (
              <li key={a.slug}>
                <Ir href={`/areas-de-atuacao/${a.slug}`}>
                  <strong>{a.nome}</strong>
                  <span>
                    {a.resumo} {a.bairros.join(", ")}.
                  </span>
                  <i aria-hidden="true">→</i>
                </Ir>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="secao medida">
        <div className="prosa">
          <h2 style={{ marginTop: 0 }}>O que muda de uma região para outra</h2>
          <p>
            Muda o que se vende e, com isso, o que a foto precisa mostrar. O atacado do Centro pede
            rapidez e padrão. As fábricas da Zona Leste fotografam ao lado do estoque. As marcas da
            Zona Oeste querem dirigir a cena. Na Zona Sul, a distância decide o formato. Na Zona
            Norte, quem manda é a data da feira.
          </p>
          <p>
            É de outra cidade? Você pode{" "}
            <Ir href="/como-funciona/envie-seu-produto" className="seta">
              enviar seus produtos
            </Ir>{" "}
            e aprovar tudo à distância.
          </p>
        </div>
      </section>
      <Final />
    </main>
  );
}
