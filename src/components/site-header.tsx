import { Button } from "@/design-system/photoestudio-2b65f8";
import { Link } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";
import logo from "@/assets/logo.png";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <nav aria-label="Navegação principal" className="site-width mx-auto px-gutter md:px-gutter h-gutter flex items-center justify-between">
        <Link to="/" className="flex items-center text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`${STUDIO.name} — página inicial`}>
          <img src={logo} alt={`${STUDIO.name} logo`} className="h-gutter w-auto" width={40} height={32} />
        </Link>
        <ul className="flex items-center gap-gutter md:gap-gutter list-none">
          <li>
            <Button asChild variant="ghost" size="sm"><Link to="/servicos">Serviços</Link></Button>
          </li>
          <li>
            <Button asChild variant="ghost" size="sm"><Link to="/sobre">Sobre</Link></Button>
          </li>
          <li>
            <Button asChild variant="solid" size="sm"><Link to="/contato">
              Orçamento
            </Link></Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
