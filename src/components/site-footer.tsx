import { Link } from "@tanstack/react-router";
import { STUDIO } from "@/data/studio";
import { services } from "@/data/services";
import { areas } from "@/data/areas";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="bg-zinc-50 py-16 px-6 border-t border-zinc-950/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <img src={logo} alt={`${STUDIO.name} logo`} className="h-9 w-auto" width={45} height={36} />
              <span className="font-serif text-lg italic text-zinc-900">{STUDIO.name}</span>
            </div>
            <p className="mt-4 text-sm text-zinc-600 max-w-[28ch]">
              Estúdio de fotografia profissional de produtos em {STUDIO.address.city}.
            </p>
          </div>

          <nav aria-label="Serviços" className="space-y-3">
            <h2 className="text-xs font-semibold text-zinc-900 uppercase tracking-widest">Serviços</h2>
            <ul className="space-y-2 list-none">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/servicos/$slug"
                    params={{ slug: s.slug }}
                    className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Áreas de atuação" className="space-y-3">
            <h2 className="text-xs font-semibold text-zinc-900 uppercase tracking-widest">Áreas de atuação</h2>
            <ul className="space-y-2 list-none">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    to="/areas-de-atuacao/$bairro"
                    params={{ bairro: a.slug }}
                    className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors"
                  >
                    Fotógrafo em {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-zinc-900 uppercase tracking-widest">Contato</h2>
            <address className="not-italic text-sm text-zinc-600 space-y-1">
              <p>
                {STUDIO.address.street}<br />
                {STUDIO.address.neighborhood}, {STUDIO.address.city} — {STUDIO.address.state}<br />
                CEP {STUDIO.address.zip}
              </p>
              <p>
                <a href={`mailto:${STUDIO.email}`} className="hover:text-zinc-900 transition-colors">
                  {STUDIO.email}
                </a>
              </p>
              <p>
                <a href={STUDIO.phoneHref} className="hover:text-zinc-900 transition-colors">
                  {STUDIO.phone}
                </a>
              </p>
              <p className="text-xs text-zinc-500 pt-2">{STUDIO.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-950/5 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {STUDIO.name}. CNPJ {STUDIO.cnpj}. Todos os direitos reservados.
          </p>
          <nav aria-label="Páginas institucionais" className="text-xs text-zinc-500 flex gap-6">
            <Link to="/sobre" className="hover:text-zinc-900 transition-colors">Sobre o estúdio</Link>
            <Link to="/contato" className="hover:text-zinc-900 transition-colors">Contato</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
