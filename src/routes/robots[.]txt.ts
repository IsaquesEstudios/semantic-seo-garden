import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { abs } from "@/data/site";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(`User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
