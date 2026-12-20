import { createFileRoute } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Galeria, Ir } from "@/components/site/blocos";
import { foto, todasAsFotos } from "@/data/fotos";
import { abs, crumbsLd, seo } from "@/data/site";

const trilha = [{ name: "Portfólio", path: "/portfolio" }];
const por = (c: string) => todasAsFotos.filter((id) => foto(id).categoria === c);

export const Route = createFileRoute("/portfolio")({
  head: () =>
    seo({
      title: "Portfólio de Fotografia de Produtos | Fotos Reais",
      description:
        "Veja fotos reais de produtos: bolsas, suplementos, garrafa de inox e fitas tecidas. Exemplos em fundo branco e com textura, feitos para loja e catálogo.",
      path: "/portfolio",
      ld: [
        crumbsLd(trilha),
        {
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "Portfólio de fotografia de produtos",
          url: abs("/portfolio"),
          image: todasAsFotos.map((id) => ({
            "@type": "ImageObject",
            contentUrl: abs(foto(id).src),
            name: foto(id).titulo,
            description: foto(id).alt,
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
        titulo="Portfólio de fotografia de produtos"
        lide="Produtos reais, fotografados por nós. Repare em como a luz muda de um material para outro."
        trilha={trilha}
      >
        <BotaoWhatsapp className="claro" />
      </Capa>
      <section className="secao medida" aria-labelledby="bolsas">
        <div className="abre">
          <h2 id="bolsas">Bolsas e acessórios</h2>
          <p>
            Veludo, cetim e franjas. O desafio é manter a textura nas peças escuras e a silhueta
            limpa em todas.{" "}
            <Ir href="/servicos/fotografia-de-bolsas-e-acessorios" className="seta">
              Saiba mais sobre fotos de bolsas
            </Ir>
          </p>
        </div>
        <Galeria ids={por("Bolsas e acessórios")} tres />
      </section>
      <section className="secao medida" aria-labelledby="objetos">
        <div className="abre">
          <h2 id="objetos">Embalagens e utilidades</h2>
          <p>
            No frasco, o rótulo precisa estar legível. No inox, o reflexo desenha a forma.{" "}
            <Ir href="/servicos/fotografo-still" className="seta">
              Entenda a fotografia still
            </Ir>
          </p>
        </div>
        <Galeria ids={[...por("Embalagens e suplementos"), ...por("Utilidades")]} duas />
      </section>
      <section className="secao medida" aria-labelledby="texteis">
        <div className="abre">
          <h2 id="texteis">Têxteis e aviamentos</h2>
          <p>
            A mesma posição em cores diferentes, para comparar tom, brilho e trama.{" "}
            <Ir href="/servicos/fotografia-de-texteis-e-aviamentos" className="seta">
              Veja como fotografamos tecidos
            </Ir>
          </p>
        </div>
        <Galeria ids={por("Têxteis e aviamentos")} />
      </section>
      <Final />
    </main>
  );
}
