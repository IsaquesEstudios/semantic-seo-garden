import { Button, Heading, IndexLabel } from "@/design-system/cozy-code-library-c3e513";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { STUDIO } from "@/data/studio";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <IndexLabel tone="muted">Erro 404</IndexLabel>
        <Heading as="h1" size="h1" className="mt-4">Página não encontrada</Heading>
        <p className="mt-4 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-8">
          <Button asChild variant="secondary" size="sm"><Link
            to="/"
          >
            Voltar para a página inicial
          </Link></Button>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <Heading as="h1" size="h1">Esta página não carregou</Heading>
        <p className="mt-4 text-sm text-muted-foreground">
          Algo deu errado. Tente novamente ou volte para a página inicial.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="secondary"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-secondary"
          >
            Tentar novamente
          </Button>
          <Button asChild variant="secondary" size="sm"><a
            href="/"
          >
            Página inicial
          </a></Button>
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
      { name: "google-site-verification", content: "rjzvayqFIvqhHCOuPV4QCBLX2kZfj_e-pFcu7jyyDEA" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Poppins:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap",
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
