import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { paginas } from "@/data/paginas";
import { SITE, abs } from "@/data/site";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        const grupos = paginas.map(
          (g) =>
            `## ${g.grupo}\n\n${g.itens.map((i) => `- [${i.nome}](${abs(i.path)}): ${i.resumo}`).join("\n")}`,
        );
        const texto = `# ${SITE.name}\n\n> Fotografia de produtos em São Paulo para e-commerce, catálogo e campanha. O cliente pode enviar os produtos, receber a equipe no endereço dele ou acompanhar a sessão em estúdio alugado.\n\n${grupos.join("\n\n")}\n`;
        return new Response(texto, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
