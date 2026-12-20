import { createFileRoute } from "@tanstack/react-router";
import { BotaoWhatsapp, Capa, Final, Ir, Perguntas } from "@/components/site/blocos";
import { crumbsLd, seo } from "@/data/site";

const trilha = [{ name: "Preços", path: "/precos" }];

export const Route = createFileRoute("/precos")({
  head: () =>
    seo({
      title: "Quanto Custa Fotografia de Produtos em São Paulo?",
      description:
        "Entenda o que define o preço da fotografia de produtos: quantidade, material, fundo, tratamento e local da sessão. Saiba o que enviar para pedir um orçamento.",
      path: "/precos",
      ld: [crumbsLd(trilha)],
    }),
  component: Pagina,
});

const fatores = [
  {
    t: "Quantidade de fotos",
    d: "Montar a luz leva tempo. Em um lote maior, essa preparação se divide por mais imagens.",
  },
  {
    t: "Material do produto",
    d: "Metal, vidro e plástico brilhante exigem mais controle de reflexo que tecido ou papel.",
  },
  {
    t: "Fundo branco ou cenário",
    d: "O fundo branco segue um padrão. A foto ambientada pede objetos, testes e mais tempo por imagem.",
  },
  { t: "Tratamento", d: "Limpeza e ajuste de cor são diferentes de recorte complexo ou montagem." },
  {
    t: "Local da sessão",
    d: "Envio tem frete, visita tem deslocamento e estúdio tem locação. Cada custo aparece separado.",
  },
  {
    t: "Preparação da peça",
    d: "Passar, montar, limpar e posicionar também fazem parte do trabalho.",
  },
];

const faq = [
  {
    q: "A cobrança é por foto ou por diária?",
    a: "Depende do trabalho. Catálogos costumam ser orçados por quantidade de fotos. Campanhas, cardápios e visitas podem fazer mais sentido por período. O orçamento informa qual foi usado.",
  },
  {
    q: "A locação do estúdio está inclusa?",
    a: "Não. Quando você quer acompanhar em estúdio, o valor da locação é apresentado separadamente antes da reserva.",
  },
  {
    q: "Como gastar menos sem perder qualidade?",
    a: "Junte os produtos em um único lote, defina antes os ângulos necessários e envie as peças limpas e identificadas. Itens pequenos enviados para nós evitam o custo de deslocamento.",
  },
  {
    q: "Poucas fotos também são atendidas?",
    a: "Envie a lista mesmo que seja pequena. Dizemos qual formato compensa mais no seu caso.",
  },
];

function Pagina() {
  return (
    <main id="conteudo">
      <Capa
        titulo="Quanto custa a fotografia de produtos?"
        lide="O preço depende de quantidade, material, tipo de fundo e local da sessão. Com a lista dos seus produtos, montamos um orçamento com cada custo separado."
        trilha={trilha}
        cor="areia"
      >
        <BotaoWhatsapp
          className="claro"
          texto="Olá! Quero um orçamento. Tenho estes produtos para fotografar: "
        />
      </Capa>
      <section className="secao medida" aria-labelledby="fatores">
        <div className="abre">
          <h2 id="fatores">O que pesa no orçamento</h2>
        </div>
        <ul className="cartoes">
          {fatores.map((f) => (
            <li key={f.t}>
              <div className="cartao">
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="secao medida duas" aria-labelledby="enviar">
        <div className="prosa">
          <h2 id="enviar" style={{ marginTop: 0 }}>
            O que mandar para receber o orçamento
          </h2>
          <ul>
            <li>Foto de celular dos produtos</li>
            <li>Quantidade de itens e de fotos por item</li>
            <li>Fundo branco, ambientado ou os dois</li>
            <li>Onde as imagens serão usadas</li>
            <li>Bairro ou cidade</li>
            <li>Data em que precisa das fotos</li>
          </ul>
        </div>
        <div className="prosa">
          <h2 style={{ marginTop: 0 }}>Como comparar propostas</h2>
          <p>
            Um preço por foto só pode ser comparado quando inclui as mesmas coisas. Confira se
            tratamento, recorte, frete, deslocamento e direito de uso estão descritos.
          </p>
          <p>
            Peça também para ver fotos reais de produtos parecidos com o seu. As nossas estão no{" "}
            <Ir href="/portfolio" className="seta">
              portfólio
            </Ir>
            .
          </p>
        </div>
      </section>
      <Perguntas itens={faq} titulo="Dúvidas sobre preço" />
      <Final cor="areia" titulo="Receba um orçamento para seus produtos" />
    </main>
  );
}
