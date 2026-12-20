import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { paginas } from "@/data/paginas";
import { abs } from "@/data/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = paginas
          .flatMap((g) => g.itens)
          .map((p) => `  <url><loc>${abs(p.path)}</loc></url>`);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
