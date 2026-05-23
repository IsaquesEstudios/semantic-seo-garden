import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { STUDIO } from "@/data/studio";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-widest text-zinc-500">Erro 404</p>
        <h1 className="mt-4 font-serif text-5xl italic text-foreground">Página não encontrada</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-zinc-800"
          >
            Voltar para a página inicial
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl italic text-foreground">Esta página não carregou</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Algo deu errado. Tente novamente ou volte para a página inicial.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-zinc-800"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-zinc-100"
          >
            Página inicial
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${STUDIO.name} | Fotografia profissional de produtos em ${STUDIO.address.city}` },
      {
        name: "description",
        content:
          "Estúdio de fotografia profissional de produtos especializado em motos, gastronomia, joias, still e e-commerce em São Paulo.",
      },
      { name: "author", content: STUDIO.name },
      { property: "og:site_name", content: STUDIO.name },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#fafafa" },
      { name: "google-site-verification", content: "rjzvayqFIvqhHCOuPV4QCBLX2kZfj_e-pFcu7jyyDEA" },
      { title: "Lovable App" },
      { property: "og:title", content: "Lovable App" },
      { name: "twitter:title", content: "Lovable App" },
      { name: "description", content: "Semantic Pages is a web application designed for on-page SEO and semantic HTML structure." },
      { property: "og:description", content: "Semantic Pages is a web application designed for on-page SEO and semantic HTML structure." },
      { name: "twitter:description", content: "Semantic Pages is a web application designed for on-page SEO and semantic HTML structure." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2accb2bd-b84c-4955-8b7d-704ee969335e/id-preview-fd03c118--de71ba98-44c2-4fc0-a398-78aa4044bf40.lovable.app-1779565479967.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2accb2bd-b84c-4955-8b7d-704ee969335e/id-preview-fd03c118--de71ba98-44c2-4fc0-a398-78aa4044bf40.lovable.app-1779565479967.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..600;1,400..600&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: STUDIO.name,
          description: `Estúdio de fotografia profissional de produtos em ${STUDIO.address.city}.`,
          email: STUDIO.email,
          telephone: STUDIO.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: STUDIO.address.street,
            addressLocality: STUDIO.address.city,
            addressRegion: STUDIO.address.state,
            postalCode: STUDIO.address.zip,
            addressCountry: STUDIO.address.country,
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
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
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </QueryClientProvider>
  );
}
