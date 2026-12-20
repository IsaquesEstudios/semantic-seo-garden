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

/** Atalho fixo no canto da tela, em todas as páginas. */
export function WhatsappFlutuante() {
  return (
    <a
      className="zap"
      href={whatsapp()}
      target="_blank"
      rel="noopener"
      aria-label="Falar conosco pelo WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>
  );
}
