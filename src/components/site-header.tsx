import { Link } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";
import logo from "@/assets/logo.png";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-50/80 backdrop-blur-md border-b border-zinc-950/5">
      <nav aria-label="Navegação principal" className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-zinc-900" aria-label={`${STUDIO.name} — página inicial`}>
          <img src={logo} alt={`${STUDIO.name} logo`} className="h-8 w-auto" width={40} height={32} />
          <span className="font-serif text-xl italic tracking-tight">{STUDIO.name}</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8 list-none">
          <li>
            <Link to="/servicos" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors" activeProps={{ className: "text-sm font-medium text-zinc-900" }}>
              Serviços
            </Link>
          </li>
          <li>
            <Link to="/sobre" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors" activeProps={{ className: "text-sm font-medium text-zinc-900" }}>
              Sobre
            </Link>
          </li>
          <li>
            <Link to="/contato" className="inline-flex items-center text-sm font-medium py-2 px-4 bg-zinc-900 text-zinc-50 rounded-full ring-1 ring-zinc-900 hover:bg-zinc-800 transition-colors">
              Solicitar orçamento
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
