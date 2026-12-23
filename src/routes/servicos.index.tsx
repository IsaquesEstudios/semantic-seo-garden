import { createFileRoute } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Ir, Vitrine } from "@/components/site/blocos";
import { services } from "@/data/services";
import { abs, crumbsLd, seo } from "@/data/site";

const trilha = [{ name: "Serviços", path: "/servicos" }];

export const Route = createFileRoute("/servicos/")({
  head: () =>
    seo({
      title: "Serviços de Fotografia de Produtos em São Paulo",
      description:
        "E-commerce, bolsas, embalagens, têxteis, still, publicidade, comida, joias e motos. Compare os tipos de fotografia de produtos e escolha o ideal para você.",
      path: "/servicos",
      ld: [
        crumbsLd(trilha),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.nome,
            url: abs(`/servicos/${s.slug}`),
          })),
        },
      ],
    }),
  component: Pagina,
});

function Pagina() {
  return (
    <main id="conteudo">
      <Capa
        titulo="Serviços de fotografia de produtos"
        lide="Comece pelo tipo de produto. Cada página mostra os cuidados com o material, onde as fotos podem ser usadas e qual atendimento combina mais."
        trilha={trilha}
        imagem="cenario"
      >
        <BotaoWhatsapp className="claro" />
      </Capa>
      <section className="secao medida" aria-label="Lista de serviços">
        <Vitrine nivel="h2" />
      </section>
      <section className="secao medida" aria-labelledby="escolher">
        <div className="prosa">
          <h2 id="escolher">Como escolher</h2>
          <p>
            Se o objetivo é vender em loja virtual ou marketplace, comece pela{" "}
            <Ir href="/servicos/fotografo-de-produtos-para-site" className="seta">
              fotografia para e-commerce
            </Ir>
            . Se a imagem vai para anúncio ou lançamento, veja a{" "}
            <Ir href="/servicos/fotografia-publicitaria-de-produtos" className="seta">
              fotografia publicitária
            </Ir>
            .
          </p>
          <p>
            Seu produto não está na lista? Mande uma foto pelo WhatsApp. Dizemos se conseguimos
            atender e de que forma.
          </p>
        </div>
      </section>
      <Final />
    </main>
  );
}
