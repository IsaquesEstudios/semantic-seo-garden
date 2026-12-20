import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import serifa from "../assets/fontes/wittgenstein-latin-wght-normal.woff2?url";
import sans from "../assets/fontes/instrument-sans-latin-wght-normal.woff2?url";
import { Cabecalho, Rodape, WhatsappFlutuante } from "@/components/site/moldura";
import { NaoEncontrado } from "@/components/site/blocos";
import { SITE, businessLd } from "@/data/site";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <main id="conteudo" className="medida secao">
      <h1>Esta página não carregou</h1>
      <p style={{ margin: "1.25rem 0 2rem" }}>
        Tente de novo. Se continuar, fale conosco pelo WhatsApp {SITE.phone}.
      </p>
      <div className="botoes">
        <button
          type="button"
          className="botao"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Tentar de novo
        </button>
        <a href="/" className="botao linha">
          Ir para o início
        </a>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1d0a10" },
      { title: SITE.name },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "pt_BR" },
      { name: "google-site-verification", content: "rjzvayqFIvqhHCOuPV4QCBLX2kZfj_e-pFcu7jyyDEA" },
    ],
    links: [
      { rel: "preload", href: serifa, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: sans, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(businessLd) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => <NaoEncontrado />,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Cabecalho />
      <Outlet />
      <Rodape />
      <WhatsappFlutuante />
    </QueryClientProvider>
  );
}
