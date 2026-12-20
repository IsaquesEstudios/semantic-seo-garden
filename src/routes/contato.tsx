import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { BotaoWhatsapp, Capa } from "@/components/site/blocos";
import { modalidades } from "@/data/modalidades";
import { services } from "@/data/services";
import { SITE, abs, BUSINESS_ID, crumbsLd, seo, whatsapp } from "@/data/site";

const trilha = [{ name: "Contato", path: "/contato" }];

export const Route = createFileRoute("/contato")({
  head: () =>
    seo({
      title: "Orçamento de Fotografia de Produtos em São Paulo",
      description:
        "Peça um orçamento de fotografia de produtos pelo WhatsApp, telefone ou e-mail. Informe o produto, a quantidade de fotos e o bairro de São Paulo.",
      path: "/contato",
      ld: [
        crumbsLd(trilha),
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: abs("/contato"),
          about: { "@id": BUSINESS_ID },
        },
      ],
    }),
  component: Pagina,
});

/** Monta a mensagem e abre o WhatsApp; a pessoa confere e envia. Nada fica guardado no site. */
function enviar(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  const campo = (k: string) => String(d.get(k) ?? "").trim();
  const linhas = [
    `Olá! Meu nome é ${campo("nome")} e quero um orçamento de fotografia de produtos.`,
    `Tipo: ${campo("tipo")}`,
    `Atendimento: ${campo("atendimento")}`,
    campo("bairro") && `Bairro ou cidade: ${campo("bairro")}`,
    `Projeto: ${campo("text")}`,
  ].filter(Boolean);
  window.location.href = whatsapp(linhas.join("\n"));
}

function Pagina() {
  return (
    <main id="conteudo">
      <Capa
        titulo="Peça seu orçamento"
        lide="Conte o que você quer fotografar. Se tiver uma foto de celular do produto, mande junto na conversa."
        trilha={trilha}
      >
        <BotaoWhatsapp className="claro">Abrir o WhatsApp</BotaoWhatsapp>
      </Capa>
      <section className="secao medida passos-in" aria-label="Formulário e contatos">
        <form
          className="form"
          action={`https://wa.me/${SITE.phoneE164.slice(1)}`}
          method="get"
          onSubmit={enviar}
        >
          <h2>Monte sua mensagem</h2>
          <label>
            Seu nome
            <input name="nome" autoComplete="name" required />
          </label>
          <label>
            Tipo de produto
            <select name="tipo" defaultValue={services[0].nome}>
              {services.map((s) => (
                <option key={s.slug}>{s.nome}</option>
              ))}
              <option>Outro produto</option>
            </select>
          </label>
          <label>
            Como prefere fazer
            <select name="atendimento" defaultValue="Ainda não sei">
              <option>Ainda não sei</option>
              {modalidades.map((m) => (
                <option key={m.slug}>{m.nome}</option>
              ))}
            </select>
          </label>
          <label>
            Bairro ou cidade
            <input name="bairro" autoComplete="address-level2" />
          </label>
          <label>
            Sobre o projeto
            <textarea
              name="text"
              rows={4}
              required
              placeholder="Ex.: 20 bolsas, 3 fotos de cada, fundo branco"
            />
          </label>
          <button className="botao" type="submit">
            Continuar no WhatsApp
          </button>
          <p className="nota">O WhatsApp abre com a mensagem pronta. Você confere e envia.</p>
        </form>
        <div>
          <div className="abre" style={{ marginBottom: "1.5rem" }}>
            <h2>Fale direto</h2>
          </div>
          <dl className="contatos">
            <div>
              <dt>WhatsApp e telefone</dt>
              <dd>
                <a href={`tel:${SITE.phoneE164}`}>{SITE.phone}</a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>Atendimento</dt>
              <dd>{SITE.hours}</dd>
            </div>
            <div>
              <dt>Onde atendemos</dt>
              <dd>Toda a cidade de São Paulo</dd>
            </div>
          </dl>
          <p className="nota" style={{ marginTop: "1.5rem" }}>
            Não recebemos visitas sem agendamento. O endereço para envio de produtos é informado
            depois de combinarmos o trabalho.
          </p>
        </div>
      </section>
    </main>
  );
}
