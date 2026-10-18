import { Button } from "@/design-system/cozy-code-library-c3e513";
import { Link } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";
import logo from "@/assets/logo.png";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <nav aria-label="Navegação principal" className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`${STUDIO.name} — página inicial`}>
          <img src={logo} alt={`${STUDIO.name} logo`} className="h-8 w-auto" width={40} height={32} />
        </Link>
        <ul className="flex items-center gap-2 md:gap-8 list-none">
          <li>
            <Button asChild variant="ghost" size="sm"><Link to="/servicos">Serviços</Link></Button>
          </li>
          <li>
            <Button asChild variant="ghost" size="sm"><Link to="/sobre">Sobre</Link></Button>
          </li>
          <li>
            <Button asChild variant="primary" size="sm"><Link to="/contato">
              Orçamento
            </Link></Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
