import { Button, Container } from "@/design-system/photoestudio-2b65f8";
import { Link, useLocation } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";
import logo from "@/assets/logo.png";

export function SiteHeader() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  return (
    <header className={isHome ? "editorial-header dark w-full text-foreground" : "w-full bg-background border-b border-border"}>
      <Container>
      <nav aria-label="Navegação principal" className="site-navigation px-gutter py-gutter flex items-center justify-between gap-gutter">
        <Link to="/" className="flex items-center text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`${STUDIO.name} — página inicial`}>
          <img src={logo} alt={`${STUDIO.name} logo`} className="site-logo w-auto" width={40} height={32} />
        </Link>
        <ul className="flex items-center gap-0 md:gap-gutter list-none">
          <li>
            <Button asChild variant="ghost" size="sm"><Link to="/" aria-current={isHome ? "page" : undefined}>Início</Link></Button>
          </li>
          <li>
            <Button asChild variant="ghost" size="sm"><Link to="/servicos" aria-current={pathname.startsWith("/servicos") ? "page" : undefined}>Serviços</Link></Button>
          </li>
          <li>
            <Button asChild variant="ghost" size="sm"><Link to="/sobre" aria-current={pathname === "/sobre" ? "page" : undefined}>Sobre</Link></Button>
          </li>
          <li>
            <Button asChild variant="outline" size="sm"><Link to="/contato" aria-current={pathname === "/contato" ? "page" : undefined}>
              Orçamento
            </Link></Button>
          </li>
        </ul>
      </nav>
      </Container>
    </header>
  );
}
