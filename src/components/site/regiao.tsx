import { getModalidade } from "@/data/modalidades";
import { getService } from "@/data/services";
import type { Area, Bloco } from "@/data/areas";
import { Galeria, Imagem, Ir, Passos, Perguntas } from "./blocos";

const Lista = ({ itens }: { itens: string[] }) => (
  <ul className="lista">
    {itens.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);

/** Desenha um bloco da página de região. A escolha e a ordem ficam em src/data/areas.ts. */
export function BlocoRegiao({ bloco: b, id, area }: { bloco: Bloco; id: string; area: Area }) {
  if (b.tipo === "perguntas") return <Perguntas itens={b.itens} titulo={b.titulo} />;

  const abre = (intro?: string) => (
    <div className="abre">
      <h2 id={id}>{b.titulo}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );

  if (b.tipo === "texto")
    return (
      <section className={`secao medida ${b.imagem ? "passos-in" : ""}`} aria-labelledby={id}>
        <div className="prosa">
          <h2 id={id} style={{ marginTop: 0 }}>
            {b.titulo}
          </h2>
          {b.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {b.lista && <Lista itens={b.lista} />}
        </div>
        {b.imagem && (
          <div className="passos-foto">
            <Imagem id={b.imagem} sizes="(width < 48rem) 92vw, 520px" />
          </div>
        )}
      </section>
    );

  if (b.tipo === "trabalho")
    return (
      <section className="secao medida trabalho" aria-labelledby={id}>
        <div className="prosa">
          <h2 id={id} style={{ marginTop: 0 }}>
            {b.titulo}
          </h2>
          {b.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <p>
            <Ir href="/portfolio" className="seta">
              {b.fotos.length > 1 ? "Fotos reais" : "Foto real"} do nosso portfólio: ver mais
            </Ir>
          </p>
        </div>
        <Galeria ids={b.fotos} duas={b.fotos.length > 1} uma={b.fotos.length === 1} />
      </section>
    );

  if (b.tipo === "atendimento") {
    const m = getModalidade(b.modalidade)!;
    return (
      <section className="secao medida" aria-labelledby={id}>
        <div className="escura">
          <div className="abre" style={{ marginBottom: "1.75rem" }}>
            <h2 id={id}>{b.titulo}</h2>
            {b.texto.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="botoes">
            <Ir href={`/como-funciona/${m.slug}`} className="botao claro">
              {m.nome}: ver detalhes
            </Ir>
            <Ir href="/como-funciona" className="botao linha">
              Comparar as três opções
            </Ir>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="secao medida" aria-labelledby={id}>
      {abre("intro" in b ? b.intro : undefined)}
      {b.tipo === "tabela" && (
        <table className="tabela" aria-labelledby={id}>
          <thead>
            <tr>
              {b.colunas.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.linhas.map(([nome, ...resto]) => (
              <tr key={nome}>
                <th scope="row">{nome}</th>
                {resto.map((x, i) => (
                  <td key={b.colunas[i + 1]} data-coluna={b.colunas[i + 1]}>
                    {x}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {b.tipo === "cartoes" && (
        <ul className="cartoes dois">
          {b.itens.map((p) => (
            <li key={p.t}>
              <div className="cartao">
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {b.tipo === "passos" && (
        <div className="passos-in">
          <Passos itens={b.itens} />
          <div className="passos-foto">
            <Imagem id={b.imagem} sizes="(width < 48rem) 92vw, 520px" />
          </div>
        </div>
      )}
      {b.tipo === "comparacao" && (
        <div className="lados">
          {b.lados.map((l) => (
            <div key={l.t}>
              <h3>{l.t}</h3>
              <Lista itens={l.itens} />
            </div>
          ))}
        </div>
      )}
      {b.tipo === "bairros" && (
        <ul className="grupos">
          {area.grupos.map((g) => (
            <li key={g.t}>
              <div>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </div>
              <div className="bairros" role="list">
                {g.bairros.map((x) => (
                  <span key={x} role="listitem">
                    {x}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
      {b.tipo === "servicos" && (
        <ul className={b.itens.length === 2 ? "cartoes dois" : "cartoes"}>
          {b.itens.map((x) => (
            <li key={x.slug}>
              <Ir href={`/servicos/${x.slug}`} className="cartao">
                <h3>{getService(x.slug)!.nome}</h3>
                <p>{x.motivo}</p>
              </Ir>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
