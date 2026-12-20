import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { Abertura } from "@/components/site/abertura";
import { Final, Galeria, Imagem, Ir, Passos, Perguntas, Vitrine } from "@/components/site/blocos";
import { Luz } from "@/components/site/luz";
import { areas } from "@/data/areas";
import type { IlustraId } from "@/data/ilustracoes";
import { modalidades } from "@/data/modalidades";
import { SITE, abs, seo } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Fotografia de Produtos em São Paulo | E-commerce e Still",
      description:
        "Fotografia de produtos em São Paulo para loja virtual, marketplace e campanha. Envie seu produto, receba nossa equipe ou acompanhe em estúdio. Peça orçamento.",
      path: "/",
      ld: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          url: abs("/"),
          inLanguage: "pt-BR",
        },
      ],
    }),
  component: Home,
});

const materiais: {
  t: string;
  d: string;
  cor: string;
  imagem: IlustraId;
  link: string;
  href: string;
}[] = [
  {
    t: "Veludo",
    d: "Muda de tom conforme o ângulo. A luz lateral mostra o relevo do pelo e mantém a cor viva, mesmo nas peças escuras.",
    cor: "bordo",
    imagem: "veludo",
    link: "Fotos de bolsas",
    href: "/servicos/fotografia-de-bolsas-e-acessorios",
  },
  {
    t: "Metal",
    d: "Funciona como espelho. Em vez de iluminar a garrafa, iluminamos o que ela reflete. É isso que desenha a curva.",
    cor: "grafite",
    imagem: "metal",
    link: "Fotografia still",
    href: "/servicos/fotografo-still",
  },
  {
    t: "Rótulo",
    d: "A superfície é curva e brilhante, mas o texto precisa continuar legível. O reflexo fica fora da área que vende.",
    cor: "marinho",
    imagem: "rotulo",
    link: "Fotos de embalagens",
    href: "/servicos/fotografia-de-embalagens-e-suplementos",
  },
  {
    t: "Trama",
    d: "Quem compra tecido pela internet quer ver o fio. A luz rasante faz a textura aparecer sem mudar a cor.",
    cor: "areia",
    imagem: "trama",
    link: "Fotos de têxteis",
    href: "/servicos/fotografia-de-texteis-e-aviamentos",
  },
];

const passos = [
  {
    t: "Conte o que você precisa",
    d: "Produto, quantidade de fotos e onde elas serão usadas. Uma foto de celular já ajuda a entender a peça.",
  },
  {
    t: "Escolha como fazer",
    d: "Envio, visita ou estúdio alugado. Indicamos a opção que faz mais sentido e mandamos o orçamento.",
  },
  {
    t: "Fotografamos",
    d: "Definimos a primeira imagem como referência e mantemos o padrão nas seguintes.",
  },
  { t: "Você aprova", d: "As fotos só são finalizadas depois da sua avaliação." },
];

const faq = [
  {
    q: "Quanto custa a fotografia de produtos?",
    a: "O valor depende da quantidade de fotos, do tipo de produto, do fundo e do local da sessão. Envie a lista de itens pelo WhatsApp para receber um orçamento. A página de preços explica o que pesa em cada caso.",
  },
  {
    q: "Preciso ir até o estúdio?",
    a: "Não. Você pode enviar os produtos e aprovar as fotos à distância, ou receber nossa equipe no seu endereço. Se quiser acompanhar em estúdio, reservamos um espaço alugado.",
  },
  {
    q: "Vocês atendem toda a cidade de São Paulo?",
    a: "Sim. Atendemos o Centro e as zonas Leste, Oeste, Sul e Norte. Quem é de outra cidade pode enviar os produtos.",
  },
  {
    q: "As fotos servem para Mercado Livre e Shopee?",
    a: "Sim. Informe onde você vende para prepararmos fundo, proporção e medidas de acordo com cada canal.",
  },
  {
    q: "Fazem fotos com fundo branco e ambientadas?",
    a: "Sim. O fundo branco funciona melhor em loja e marketplace. A foto ambientada é indicada para redes sociais, anúncios e banners.",
  },
];

function Home() {
  return (
    <main id="conteudo">
      <Abertura />

      <section className="secao medida" aria-labelledby="materiais">
        <div className="abre">
          <h2 id="materiais">Cada material pede uma luz</h2>
        </div>
        <div className="materiais">
          {materiais.map((m, i) => (
            <article
              key={m.t}
              className={`material cor-${m.cor}`}
              style={{ "--i": i } as CSSProperties}
            >
              <div className="material-texto">
                <h3>{m.t}</h3>
                <p>{m.d}</p>
                <Ir href={m.href} className="botao claro">
                  {m.link}
                </Ir>
              </div>
              <div className="material-foto">
                <Luz id={m.imagem} sizes="(width < 48rem) 92vw, 620px" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="secao medida" aria-labelledby="formas">
        <div className="abre centro">
          <h2 id="formas">Três jeitos de fotografar seu produto</h2>
          <p>Escolha pelo tamanho da peça, pela sua agenda e por quanto você quer participar.</p>
        </div>
        <ul className="formas">
          {modalidades.map((m) => (
            <li key={m.slug}>
              <Ir href={`/como-funciona/${m.slug}`} className="visor">
                <Imagem id={m.imagem} sizes="(width < 48rem) 92vw, 400px" alt="" />
                <div>
                  <h3>{m.nome}</h3>
                  <p>{m.resumo}</p>
                </div>
              </Ir>
            </li>
          ))}
        </ul>
      </section>

      <section className="secao medida folha" aria-labelledby="fotos">
        <div className="abre">
          <h2 id="fotos">Produtos que já fotografamos</h2>
          <p>Nosso portfólio. Estas fotos são reais, feitas por nós para marcas e lojas.</p>
        </div>
        <Galeria
          ids={[
            "bolsa-veludo-bordo",
            "garrafa-termica-inox",
            "frasco-suplemento-capsulas",
            "bolsa-rosa-franjas",
          ]}
        />
        <p style={{ marginTop: "1.75rem" }}>
          <Ir href="/portfolio" className="seta">
            Ver o portfólio completo
          </Ir>
        </p>
      </section>

      <section className="secao medida" aria-labelledby="etapas">
        <div className="abre">
          <h2 id="etapas">Do primeiro contato à foto pronta</h2>
        </div>
        <Passos itens={passos} linha />
      </section>

      <section className="secao medida" aria-labelledby="servicos">
        <div className="abre">
          <h2 id="servicos">Um tipo de foto para cada produto</h2>
          <p>Veja os cuidados, os usos e as dúvidas mais comuns de cada categoria.</p>
        </div>
        <Vitrine />
      </section>

      <section className="secao medida" aria-labelledby="regioes">
        <div className="escura com-cidade">
          <Imagem id="cidade" sizes="(width < 48rem) 100vw, 1200px" alt="" />
          <div className="abre">
            <h2 id="regioes">Atendimento em toda São Paulo</h2>
            <p>
              Cada região tem seus tipos de negócio e sua logística. Veja como trabalhamos na sua.
            </p>
          </div>
          <ul className="regioes">
            {areas.map((a) => (
              <li key={a.slug}>
                <Ir href={`/areas-de-atuacao/${a.slug}`}>
                  <strong>{a.nome}</strong>
                  <span>{a.bairros.slice(0, 5).join(", ")} e região</span>
                  <i aria-hidden="true">→</i>
                </Ir>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Perguntas itens={faq} />
      <Final />
    </main>
  );
}
