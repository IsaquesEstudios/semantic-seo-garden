import { Link, useLocation } from "@tanstack/react-router";
import { services } from "@/data/services";
import { areas } from "@/data/areas";
import { SITE, whatsapp } from "@/data/site";
import { Ir } from "./blocos";

const itens = [
  { nome: "Serviços", href: "/servicos" },
  { nome: "Como funciona", href: "/como-funciona" },
  { nome: "Portfólio", href: "/portfolio" },
  { nome: "Regiões", href: "/areas-de-atuacao" },
  { nome: "Preços", href: "/precos" },
];

function Marca() {
  return (
    <Link to="/" className="marca" aria-label={`${SITE.name}, página inicial`}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="15" fill="#b3192b" />
        <rect
          x="17"
          y="17"
          width="30"
          height="30"
          rx="5"
          fill="none"
          stroke="#fbf7f0"
          strokeWidth="5"
        />
        <circle cx="32" cy="32" r="6" fill="#fbf7f0" />
      </svg>
      <span>
        Fotografia
        <br />
        de Produtos SP
      </span>
    </Link>
  );
}

export function Cabecalho() {
  const { pathname } = useLocation();
  const links = itens.map((i) => (
    <li key={i.href}>
      <Link to={i.href as "/"} aria-current={pathname.startsWith(i.href) ? "page" : undefined}>
        {i.nome}
      </Link>
    </li>
  ));
  return (
    <header className="topo">
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="medida topo-in">
        <Marca />
        <nav aria-label="Menu principal">
          <ul className="menu">{links}</ul>
        </nav>
        <Ir href="/contato" className="botao claro">
          <span className="so-largo">Pedir orçamento</span>
          <span className="so-estreito">Orçamento</span>
        </Ir>
        {/* A chave fecha o menu ao trocar de página; details funciona mesmo sem JavaScript. */}
        <details className="gaveta" key={pathname}>
          <summary aria-label="Abrir ou fechar o menu">
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 7h16M3 15h16" />
            </svg>
          </summary>
          <nav className="gaveta-in" aria-label="Menu do celular">
            <ul>{links}</ul>
            <Ir href="/contato" className="botao claro">
              Pedir orçamento
            </Ir>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="medida">
        <div className="rodape-in">
          <div>
            <Marca />
            <p className="nota">
              Fotos de produtos para loja virtual, catálogo e campanha, em todas as regiões de São
              Paulo.
            </p>
            <ul style={{ marginTop: "1rem" }}>
              <li>
                <a href={whatsapp()} target="_blank" rel="noopener">
                  WhatsApp {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </div>
          <nav aria-label="Serviços">
            <h2>Serviços</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Ir href={`/servicos/${s.slug}`}>{s.nome}</Ir>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Regiões atendidas">
            <h2>Regiões</h2>
            <ul>
              {areas.map((a) => (
                <li key={a.slug}>
                  <Ir href={`/areas-de-atuacao/${a.slug}`}>{a.nome}</Ir>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Informações">
            <h2>Informações</h2>
            <ul>
              <li>
                <Ir href="/como-funciona">Como funciona</Ir>
              </li>
              <li>
                <Ir href="/precos">Preços</Ir>
              </li>
              <li>
                <Ir href="/portfolio">Portfólio</Ir>
              </li>
              <li>
                <Ir href="/guias">Guias</Ir>
              </li>
              <li>
                <Ir href="/sobre">Sobre nós</Ir>
              </li>
              <li>
                <Ir href="/contato">Contato</Ir>
              </li>
            </ul>
          </nav>
        </div>
        <p className="rodape-fim">
          © {new Date().getFullYear()} {SITE.name}. CNPJ {SITE.agency.cnpj}. As imagens das páginas
          são ilustrativas, de fotógrafos do Pexels. As fotos feitas por nós estão no{" "}
          <Ir href="/portfolio" className="seta">
            portfólio
          </Ir>
          .
        </p>
      </div>
    </footer>
  );
}
