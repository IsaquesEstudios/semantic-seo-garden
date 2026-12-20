import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { foto, type FotoId } from "@/data/fotos";
import { ilustra, type IlustraId } from "@/data/ilustracoes";
import { services, type Faq } from "@/data/services";
import { whatsapp, type Crumb } from "@/data/site";

/** Link interno para caminhos vindos dos dados. */
export function Ir({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={href as "/"} className={className}>
      {children}
    </Link>
  );
}

export function Foto({
  id,
  recorte,
  sizes,
  prioridade,
  className,
  alt,
}: {
  id: FotoId;
  recorte?: boolean;
  sizes: string;
  prioridade?: boolean;
  className?: string;
  alt?: string;
}) {
  const f = foto(id, recorte);
  return (
    <img
      src={f.src}
      srcSet={f.srcSet}
      sizes={sizes}
      width={f.w}
      height={f.h}
      alt={alt ?? (recorte ? f.alt.replace(/, (fotografada )?em fundo branco/, "") : f.alt)}
      className={className}
      loading={prioridade ? "eager" : "lazy"}
      fetchPriority={prioridade ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Imagem ilustrativa. Trabalho nosso usa o componente Foto, em blocos de portfólio. */
export function Imagem({
  id,
  sizes,
  prioridade,
  className,
  alt,
}: {
  id: IlustraId;
  sizes: string;
  prioridade?: boolean;
  className?: string;
  alt?: string;
}) {
  const f = ilustra(id);
  return (
    <img
      src={f.src}
      srcSet={f.srcSet}
      sizes={sizes}
      width={f.w}
      height={f.h}
      alt={alt ?? f.alt}
      className={className}
      loading={prioridade ? "eager" : "lazy"}
      fetchPriority={prioridade ? "high" : undefined}
      decoding="async"
    />
  );
}

export function BotaoWhatsapp({
  texto,
  children = "Pedir orçamento no WhatsApp",
  className = "",
}: {
  texto?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a className={`botao ${className}`} href={whatsapp(texto)} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

export function Trilha({ itens }: { itens: Crumb[] }) {
  return (
    <nav aria-label="Trilha de navegação" className="trilha">
      <ol>
        <li>
          <Ir href="/">Início</Ir>
        </li>
        {itens.map((c, i) => (
          <li key={c.path} aria-current={i === itens.length - 1 ? "page" : undefined}>
            {i === itens.length - 1 ? c.name : <Ir href={c.path}>{c.name}</Ir>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Capa({
  titulo,
  lide,
  trilha,
  cor = "bordo",
  imagem,
  children,
}: {
  titulo: string;
  lide: string;
  trilha: Crumb[];
  cor?: "bordo" | "marinho" | "areia";
  imagem?: IlustraId;
  children?: ReactNode;
}) {
  return (
    <header className={`capa cor-${cor}`}>
      {imagem && (
        <div className="capa-imagem">
          <Imagem id={imagem} sizes="(width < 48rem) 100vw, 62vw" prioridade alt="" />
        </div>
      )}
      <div className={`medida capa-in ${imagem ? "com-imagem" : ""}`}>
        <Trilha itens={trilha} />
        <h1>{titulo}</h1>
        <p className="lide">{lide}</p>
        {children && <div className="botoes">{children}</div>}
      </div>
    </header>
  );
}

export function Galeria({
  ids,
  tres,
  duas,
  uma,
}: {
  ids: FotoId[];
  tres?: boolean;
  duas?: boolean;
  uma?: boolean;
}) {
  return (
    <ul className={`galeria ${tres ? "tres" : ""} ${duas ? "so-duas" : ""} ${uma ? "so-uma" : ""}`}>
      {ids.map((id) => {
        const f = foto(id);
        const larga = f.w > f.h;
        return (
          <li key={id} className={larga ? "larga" : undefined}>
            <figure>
              <div className="quadro">
                <Foto
                  id={id}
                  sizes={larga ? "(width < 48rem) 92vw, 590px" : "(width < 48rem) 45vw, 290px"}
                />
              </div>
              <figcaption>
                {f.titulo}
                <span>{f.categoria}</span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

export function Passos({ itens, linha }: { itens: { t: string; d: string }[]; linha?: boolean }) {
  return (
    <ol className={linha ? "passos linha-do-tempo" : "passos"}>
      {itens.map((p, i) => (
        <li key={p.t}>
          <span className="n" aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Perguntas({
  itens,
  titulo = "Perguntas frequentes",
}: {
  itens: Faq[];
  titulo?: string;
}) {
  return (
    <section className="secao medida duas" aria-labelledby="perguntas">
      <div>
        <h2 id="perguntas">{titulo}</h2>
        <p className="nota" style={{ marginTop: "1rem" }}>
          Não achou sua dúvida?{" "}
          <a
            className="seta"
            href={whatsapp("Olá! Tenho uma dúvida sobre fotografia de produtos.")}
            target="_blank"
            rel="noopener"
          >
            Pergunte pelo WhatsApp
          </a>
        </p>
      </div>
      <div className="faq">
        {itens.map((f) => (
          <details key={f.q}>
            <summary>
              <h3>{f.q}</h3>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Final({
  titulo = "Vamos fotografar seu produto?",
  texto = "Conte o que você vende, de quantas fotos precisa e onde elas vão aparecer. Respondemos com o melhor formato e o orçamento.",
  cor = "marinho",
  mensagem,
}: {
  titulo?: string;
  texto?: string;
  cor?: "bordo" | "marinho" | "areia";
  mensagem?: string;
}) {
  return (
    <section className="secao medida" aria-labelledby="final">
      <div className={`final cor-${cor}`}>
        <Imagem id="frasco-pedra" sizes="(width < 48rem) 100vw, 1200px" alt="" />
        <h2 id="final">{titulo}</h2>
        <p>{texto}</p>
        <div className="botoes">
          <BotaoWhatsapp className="claro" texto={mensagem} />
          <Ir href="/contato" className="botao linha">
            Ver outras formas de contato
          </Ir>
        </div>
      </div>
    </section>
  );
}

/** Todos os serviços, cada um com a imagem do tipo de produto. */
export function Vitrine({ nivel: T = "h3" }: { nivel?: "h2" | "h3" }) {
  return (
    <ul className="vitrine">
      {services.map((s) => (
        <li key={s.slug}>
          <Ir href={`/servicos/${s.slug}`} className="visor">
            <Imagem
              id={s.imagem}
              sizes="(width < 48rem) 92vw, (width < 62rem) 46vw, 600px"
              alt=""
            />
            <div>
              <T>{s.nome}</T>
              <p>{s.resumo}</p>
            </div>
          </Ir>
        </li>
      ))}
    </ul>
  );
}

export function NaoEncontrado({ titulo = "Página não encontrada" }: { titulo?: string }) {
  return (
    <main id="conteudo" className="medida secao">
      <h1>{titulo}</h1>
      <p className="lide" style={{ margin: "1.25rem 0 2rem" }}>
        O endereço mudou ou não existe. Estes caminhos podem ajudar.
      </p>
      <div className="botoes">
        <Ir href="/" className="botao">
          Ir para o início
        </Ir>
        <Ir href="/servicos" className="botao linha">
          Ver os serviços
        </Ir>
      </div>
    </main>
  );
}
