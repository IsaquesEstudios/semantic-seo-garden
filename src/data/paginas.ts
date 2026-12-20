import { areas } from "./areas";
import { guias } from "./guias";
import { modalidades } from "./modalidades";
import { services } from "./services";

/** Todas as páginas públicas. Alimenta o sitemap.xml e o llms.txt. */
export const paginas: { grupo: string; itens: { path: string; nome: string; resumo: string }[] }[] =
  [
    {
      grupo: "Principais",
      itens: [
        { path: "/", nome: "Início", resumo: "Fotografia de produtos em São Paulo" },
        { path: "/servicos", nome: "Serviços", resumo: "Todos os tipos de fotografia de produto" },
        {
          path: "/como-funciona",
          nome: "Como funciona",
          resumo: "Envio, visita ou estúdio alugado",
        },
        { path: "/portfolio", nome: "Portfólio", resumo: "Fotos reais de produtos" },
        {
          path: "/areas-de-atuacao",
          nome: "Regiões",
          resumo: "Atendimento por região de São Paulo",
        },
        { path: "/precos", nome: "Preços", resumo: "O que define o valor e como pedir orçamento" },
        { path: "/guias", nome: "Guias", resumo: "Orientações para quem vende produtos" },
        { path: "/sobre", nome: "Sobre nós", resumo: "Quem somos e como trabalhamos" },
        { path: "/contato", nome: "Contato", resumo: "Orçamento por WhatsApp, telefone ou e-mail" },
      ],
    },
    {
      grupo: "Serviços",
      itens: services.map((s) => ({ path: `/servicos/${s.slug}`, nome: s.nome, resumo: s.resumo })),
    },
    {
      grupo: "Formas de atendimento",
      itens: modalidades.map((m) => ({
        path: `/como-funciona/${m.slug}`,
        nome: m.nome,
        resumo: m.resumo,
      })),
    },
    {
      grupo: "Regiões",
      itens: areas.map((a) => ({
        path: `/areas-de-atuacao/${a.slug}`,
        nome: a.nome,
        resumo: a.resumo,
      })),
    },
    {
      grupo: "Guias",
      itens: guias.map((g) => ({ path: `/guias/${g.slug}`, nome: g.titulo, resumo: g.resposta })),
    },
  ];
