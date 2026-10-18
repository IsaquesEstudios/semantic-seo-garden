import { EditorialHeading as Heading } from "@/components/editorial-heading";
import { Link } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";
import { services } from "@/data/services";
import { areas } from "@/data/areas";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="dark bg-background py-gutter px-gutter border-t border-border">
      <div className="site-width mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          <div className="md:col-span-1">
            <div className="flex items-center">
              <img src={logo} alt={`${STUDIO.name} logo`} className="h-gutter w-auto" width={45} height={36} />
            </div>
            <p className="mt-gutter text-small text-muted-foreground">
              Estúdio de fotografia profissional de produtos em {STUDIO.address.city}.
            </p>
          </div>

          <nav aria-label="Serviços" className="space-y-gutter">
            <Heading as="h2" size="h3">Serviços</Heading>
            <ul className="space-y-gutter list-none">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/servicos/$slug"
                    params={{ slug: s.slug }}
                    className="text-small text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Áreas de atuação" className="space-y-gutter">
            <Heading as="h2" size="h3">Áreas de atuação</Heading>
            <ul className="space-y-gutter list-none">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    to="/areas-de-atuacao/$bairro"
                    params={{ bairro: a.slug }}
                    className="text-small text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Fotógrafo em {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-gutter">
            <Heading as="h2" size="h3">Contato</Heading>
            <address className="not-italic text-small text-muted-foreground space-y-gutter">
              <p>
                {STUDIO.address.street}<br />
                {STUDIO.address.neighborhood}, {STUDIO.address.city} — {STUDIO.address.state}<br />
                CEP {STUDIO.address.zip}
              </p>
              <p>
                <a href={`mailto:${STUDIO.email}`} className="hover:text-foreground transition-colors">
                  {STUDIO.email}
                </a>
              </p>
              <p>
                <a href={STUDIO.phoneHref} className="hover:text-foreground transition-colors">
                  {STUDIO.phone}
                </a>
              </p>
              <p className="text-small text-muted-foreground pt-gutter">{STUDIO.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-gutter pt-gutter border-t border-border flex flex-col md:flex-row justify-between gap-gutter">
          <p className="text-small text-muted-foreground">
            © {new Date().getFullYear()} {STUDIO.name}. CNPJ {STUDIO.cnpj}. Todos os direitos reservados.
          </p>
          <nav aria-label="Páginas institucionais" className="text-small text-muted-foreground flex gap-gutter">
            <Link to="/sobre" className="hover:text-foreground transition-colors">Sobre o estúdio</Link>
            <Link to="/contato" className="hover:text-foreground transition-colors">Contato</Link>
          </nav>
        </div>
        <p className="editorial-name mt-section" aria-hidden="true">Isaques Estúdios</p>
      </div>
    </footer>
  );
}
