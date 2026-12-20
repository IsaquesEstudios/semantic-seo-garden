import { createFileRoute } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Ir } from "@/components/site/blocos";
import { modalidades } from "@/data/modalidades";
import { crumbsLd, seo } from "@/data/site";

const trilha = [{ name: "Como funciona", path: "/como-funciona" }];

export const Route = createFileRoute("/como-funciona/")({
  head: () =>
    seo({
      title: "Como Funciona a Fotografia de Produtos | São Paulo",
      description:
        "Três formas de fotografar seu produto em São Paulo: envio das peças, visita ao seu endereço ou sessão em estúdio alugado. Compare e escolha a melhor.",
      path: "/como-funciona",
      ld: [crumbsLd(trilha)],
    }),
  component: Pagina,
});

function Pagina() {
  return (
    <main id="conteudo">
      <Capa
        titulo="Como funciona a fotografia do seu produto"
        lide="Você pode enviar as peças, receber nossa equipe ou acompanhar a sessão em um estúdio alugado. O resultado segue o mesmo padrão nas três."
        trilha={trilha}
        cor="marinho"
        imagem="caixa"
      >
        <BotaoWhatsapp className="claro" />
      </Capa>
      <section className="secao medida" aria-label="Formas de atendimento">
        <ul className="cartoes">
          {modalidades.map((m) => (
            <li key={m.slug}>
              <article className="cartao">
                <h2 style={{ fontSize: "1.6rem" }}>{m.nome}</h2>
                <p>{m.resumo}</p>
                <h3 style={{ fontSize: "1.05rem", marginTop: ".5rem" }}>Indicado para</h3>
                <ul className="lista">
                  {m.indicado.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <h3 style={{ fontSize: "1.05rem", marginTop: ".5rem" }}>Custos extras</h3>
                <p>{m.custos}</p>
                <Ir href={`/como-funciona/${m.slug}`} className="seta">
                  {m.nome}: passo a passo
                </Ir>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <section className="secao medida">
        <div className="prosa">
          <h2 style={{ marginTop: 0 }}>Em dúvida entre as opções?</h2>
          <p>
            Três perguntas costumam resolver: o produto cabe em uma caixa? Ele pode viajar com
            segurança? Você quer participar das decisões durante a sessão?
          </p>
          <p>
            Se cabe e pode viajar, envie. Se é grande, frágil, valioso ou perecível, nós vamos até
            você. Se quer dirigir a sessão, o estúdio é o melhor caminho.
          </p>
        </div>
      </section>
      <Final cor="bordo" />
    </main>
  );
}
