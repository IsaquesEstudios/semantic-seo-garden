import { createFileRoute } from "@tanstack/react-router";
import { Capa, Final, Ir } from "@/components/site/blocos";
import { guias } from "@/data/guias";
import { crumbsLd, seo } from "@/data/site";

const trilha = [{ name: "Guias", path: "/guias" }];

export const Route = createFileRoute("/guias/")({
  head: () =>
    seo({
      title: "Guias de Fotografia de Produtos para Quem Vende",
      description:
        "Guias práticos sobre foto de produto: medidas para o Mercado Livre, como enviar peças para a sessão e quando usar fundo branco ou foto ambientada.",
      path: "/guias",
      ld: [crumbsLd(trilha)],
    }),
  component: () => (
    <main id="conteudo">
      <Capa
        titulo="Guias para fotografar e vender melhor"
        lide="Respostas diretas para as dúvidas que aparecem antes da sessão de fotos."
        trilha={trilha}
        cor="marinho"
      />
      <section className="secao medida" aria-label="Lista de guias">
        <ul className="cartoes">
          {guias.map((g) => (
            <li key={g.slug}>
              <Ir href={`/guias/${g.slug}`} className="cartao">
                <h2 style={{ fontSize: "1.45rem" }}>{g.titulo}</h2>
                <p>{g.metaDescription}</p>
              </Ir>
            </li>
          ))}
        </ul>
      </section>
      <Final cor="bordo" />
    </main>
  ),
});
