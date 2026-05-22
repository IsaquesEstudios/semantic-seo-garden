## Visão geral

Site institucional para fotógrafo profissional de produtos, construído em TanStack Start com foco em SEO on-page. Arquitetura em silos de conteúdo (cada rota = página real, sem âncoras `#`), HTML5 semântico estrito, hierarquia Hx rigorosa, e direção visual "Technical editorial" (paleta zinc-50/zinc-900, Newsreader serif + Instrument Sans).

Placeholders a confirmar depois (uso defaults agora para não travar):
- **Nome do estúdio**: usarei "Stúdio Lume" como placeholder editável
- **Cidade base**: São Paulo
- **Bairros**: Pinheiros, Vila Madalena, Itaim Bibi, Moema (placeholders)

## Arquitetura de rotas

```
src/routes/
  __root.tsx              → shell, meta sitewide, Header + Footer compartilhados, JSON-LD Organization
  index.tsx               → /
  sobre.tsx               → /sobre
  servicos.tsx            → /servicos (página pilar)
  servicos.$slug.tsx      → /servicos/:slug (6 serviços)
  areas-de-atuacao.$bairro.tsx → /areas-de-atuacao/:bairro
  contato.tsx             → /contato (com NAP + JSON-LD LocalBusiness)
  sitemap[.]xml.ts        → /sitemap.xml dinâmico
```

Serviços (slugs): `fotografo-de-motos`, `fotografo-de-comida`, `fotografo-de-produtos-para-site`, `fotografo-de-produtos`, `fotografo-de-joias`, `fotografo-still`.

Bairros (slugs): `pinheiros`, `vila-madalena`, `itaim-bibi`, `moema`.

## Regras de SEO aplicadas em todas as páginas

1. **HTML5 semântico obrigatório**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`, `<blockquote>/<cite>`. Sem `<div>` decorativa onde houver tag semântica adequada.
2. **Hierarquia Hx**: 1 único `<h1>` por rota com a palavra-chave principal; `<h2>` para tópicos dentro do `<main>`; `<h3>/<h4>` em cards. Sem pulos.
3. **Meta por rota** via `head()` do TanStack Start: `title`, `description`, `og:title`, `og:description`, `og:url` (relativo), canonical em folhas. `og:type=website` no root.
4. **Imagens**: toda `<img>` com `alt` descritivo + palavra-chave natural. Geração via placeholders do prototype (`data-lov-image-placeholder`).
5. **Links internos**: âncoras descritivas ("Conheça nossos serviços de fotografia de joias"), nunca "clique aqui". Uso de `<Link to="...">` tipado.
6. **JSON-LD**: `Organization` no root, `LocalBusiness` em `/contato`, `Service` em cada `/servicos/$slug`, `BreadcrumbList` em rotas profundas.
7. **NAP** padronizado: nome, endereço completo, telefone no footer + página de contato.
8. **sitemap.xml** dinâmico cobrindo todas as rotas (estáticas + os 6 serviços + 4 bairros). **robots.txt** com `Allow: /`.

## Direção visual (Technical editorial — selecionada)

- **Fontes**: Newsreader (serif itálico para H1/H2 expressivos) + Instrument Sans (corpo).
- **Paleta**: fundo `zinc-50`, texto `zinc-900`, mutado `zinc-600`, faixa escura `zinc-900` em seções de autoridade.
- **Componentes**: Header sticky com backdrop-blur, CTA pill preto, grid de especialidades 3 colunas com cards-`<article>`, seção sobre em dark, depoimentos editoriais.
- Tokens migrados verbatim para `src/styles.css` (sem re-derivar valores).

## Estrutura por página

**`/` (Home)** — H1: "Fotografia de produtos com precisão técnica". Seções: hero, especialidades (6 cards-`<article>`), portfólio (grid 12-col), sobre/E-E-A-T em dark, depoimentos, CTA final.

**`/sobre`** — H1 com keyword secundária. Conteúdo E-E-A-T: experiência, equipamentos (Phase One/Hasselblad), processo, clientes notáveis, certificações.

**`/servicos`** — Pilar. H1: "Especialidades de fotografia profissional". Grid linkando para os 6 serviços com âncoras descritivas.

**`/servicos/$slug`** — Página detalhada por serviço. H1 = nome do serviço. Seções: o que entregamos, processo, exemplos visuais, FAQ (com JSON-LD FAQPage), CTA. Loader carrega dados estáticos do serviço de um arquivo `src/data/services.ts`.

**`/areas-de-atuacao/$bairro`** — H1: "Fotógrafo de produtos em {Bairro}, São Paulo". Conteúdo: cobertura local, tempo de deslocamento, cases na região, NAP, CTA. JSON-LD LocalBusiness.

**`/contato`** — H1: "Fale com nosso estúdio". Formulário (HTML semântico com `<label for>`), bloco NAP em `<address>`, mapa estático opcional, horários.

## Detalhes técnicos

- Imagens dos placeholders geradas via `imagegen` para `src/assets/`, importadas como ES6.
- Header e Footer extraídos para `src/components/site-header.tsx` e `src/components/site-footer.tsx`, renderizados em `__root.tsx`.
- Dados de serviços e bairros em arquivos TS estáticos (`src/data/services.ts`, `src/data/areas.ts`) — sem backend.
- `head()` por rota lê de `loaderData` quando dinâmico ($slug/$bairro).
- `Route.useParams()` em `notFoundComponent`; `defaultErrorComponent` no router.
- Sem Lovable Cloud (sem persistência necessária neste momento).

## Ordem de execução

1. Atualizar `src/styles.css` com tokens da direção (fontes Google, paleta zinc).
2. Criar `SiteHeader` + `SiteFooter` e wire em `__root.tsx` (com JSON-LD Organization).
3. Construir `/` (Home) primeiro — conforme pedido do usuário — aplicando semântica e Hx antes de polir visual.
4. Gerar imagens reais para os placeholders da Home.
5. Criar `/sobre`, `/servicos`, `/contato` (rotas estáticas) com meta próprio.
6. Criar `src/data/services.ts` + rota `/servicos/$slug` + 6 entradas.
7. Criar `src/data/areas.ts` + rota `/areas-de-atuacao/$bairro` + 4 bairros.
8. Criar `sitemap.xml.ts` dinâmico + `public/robots.txt`.
9. QA: verificar build, semântica e meta por rota.

## Itens para você confirmar depois (não bloqueiam o início)

- Nome real do estúdio/marca
- Cidade base + lista final de bairros
- Telefone/email/endereço reais para o NAP
- Logos e fotos reais (substituir as geradas)
