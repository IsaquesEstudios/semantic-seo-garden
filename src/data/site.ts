/**
 * Fonte única dos dados do site. Títulos, canonical, sitemap, robots, llms.txt,
 * dados estruturados e o redirecionamento do www usam `name` e `url` daqui.
 */
export const SITE = {
  name: "Fotografia de Produtos SP",
  url: "https://fotografoprodutos.com.br",
  email: "contato@isaquesestudios.com",
  phone: "(11) 98340-4368",
  phoneE164: "+5511983404368",
  city: "São Paulo",
  state: "SP",
  hours: "Segunda a sexta, das 9h às 18h",
  agency: {
    name: "Isaques Estúdios",
    legalName: "Isaques Estudios Serviços de Publicidade LTDA",
    cnpj: "54.497.080/0001-61",
    url: "https://isaquesestudios.com/",
  },
} as const;

export const abs = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

export const whatsapp = (text = "Olá! Quero um orçamento de fotografia de produtos.") =>
  `https://wa.me/${SITE.phoneE164.slice(1)}?text=${encodeURIComponent(text)}`;

type Ld = Record<string, unknown>;

export const BUSINESS_ID = `${SITE.url}/#empresa`;

export const businessLd: Ld = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: SITE.name,
  description:
    "Fotografia de produtos em São Paulo para e-commerce, marketplaces, catálogos e campanhas, com envio do produto, atendimento no local do cliente ou sessão em estúdio alugado.",
  url: abs("/"),
  image: abs("/og.jpg"),
  logo: abs("/apple-touch-icon.png"),
  telephone: SITE.phoneE164,
  email: SITE.email,
  areaServed: { "@type": "City", name: "São Paulo" },
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    addressCountry: "BR",
  },
  parentOrganization: {
    "@type": "Organization",
    name: SITE.agency.name,
    legalName: SITE.agency.legalName,
    taxID: SITE.agency.cnpj,
    url: SITE.agency.url,
  },
};

export type Crumb = { name: string; path: string };

export const crumbsLd = (items: Crumb[]): Ld => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Início", path: "/" }, ...items].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

export const serviceLd = (
  name: string,
  description: string,
  path: string,
  area: Ld = { "@type": "City", name: "São Paulo" },
): Ld => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: abs(path),
  provider: { "@id": BUSINESS_ID },
  areaServed: area,
});

/** Metadados completos de uma página, sempre com endereços absolutos. */
export function seo(p: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Capa própria da página, em 1344 x 756. */
  imagem?: string;
  ld?: Ld[];
}) {
  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { property: "og:title", content: p.title },
      { property: "og:description", content: p.description },
      { property: "og:url", content: abs(p.path) },
      { property: "og:type", content: p.type ?? "website" },
      { property: "og:image", content: abs(p.imagem ?? "/og.jpg") },
      { property: "og:image:width", content: p.imagem ? "1344" : "1200" },
      { property: "og:image:height", content: p.imagem ? "756" : "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: abs(p.imagem ?? "/og.jpg") },
    ],
    links: [{ rel: "canonical", href: abs(p.path) }],
    scripts: (p.ld ?? []).map((ld) => ({
      type: "application/ld+json",
      children: JSON.stringify(ld),
    })),
  };
}
