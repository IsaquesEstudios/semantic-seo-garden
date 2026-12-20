import { createFileRoute } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Imagem, Ir } from "@/components/site/blocos";
import { SITE, crumbsLd, seo } from "@/data/site";

const trilha = [{ name: "Sobre nós", path: "/sobre" }];

export const Route = createFileRoute("/sobre")({
  head: () =>
    seo({
      title: "Sobre Nós | Fotografia de Produtos em São Paulo",
      description:
        "Conheça quem está por trás das fotos: como trabalhamos, por que alugamos o estúdio conforme o projeto e o que você pode esperar do atendimento.",
      path: "/sobre",
      ld: [crumbsLd(trilha)],
    }),
  component: Pagina,
});

function Pagina() {
  return (
    <main id="conteudo">
      <Capa
        titulo="Fotografamos produtos para quem precisa vendê-los"
        lide="Trabalhamos com marcas, lojas e fabricantes de São Paulo que precisam mostrar bem o que fazem."
        trilha={trilha}
      >
        <BotaoWhatsapp className="claro" />
      </Capa>
      <section className="secao medida passos-in" aria-labelledby="jeito">
        <div className="prosa">
          <h2 id="jeito" style={{ marginTop: 0 }}>
            Nosso jeito de trabalhar
          </h2>
          <p>
            Uma boa foto de produto responde perguntas. Qual é a cor? Como é o tecido? O que vem na
            embalagem? Começamos por essas respostas e só depois pensamos em efeito.
          </p>
          <p>
            Não mantemos um estúdio aberto ao público. Para peças que podem viajar, recebemos o
            envio. Para as que não podem, vamos até você. Quando o cliente quer acompanhar, alugamos
            um espaço adequado ao projeto.
          </p>
          <p>
            Nada é finalizado sem a sua aprovação. Combinamos os custos antes, mostramos as imagens
            e ajustamos o que foi previsto no briefing.
          </p>
          <h2>O que você encontra aqui</h2>
          <ul>
            <li>Portfólio formado por fotos reais, feitas por nós</li>
            <li>Custos de frete, deslocamento e locação informados à parte</li>
            <li>Atendimento direto pelo WhatsApp</li>
          </ul>
          <p className="nota">
            Este site é um projeto da{" "}
            <a href={SITE.agency.url} className="seta" target="_blank" rel="noopener">
              {SITE.agency.name}
            </a>
            , agência de publicidade de São Paulo. CNPJ {SITE.agency.cnpj}.
          </p>
          <p>
            <Ir href="/portfolio" className="seta">
              Ver nosso portfólio
            </Ir>
          </p>
        </div>
        <div className="passos-foto">
          <Imagem id="bancada" sizes="(width < 48rem) 92vw, 500px" />
        </div>
      </section>
      <Final />
    </main>
  );
}
