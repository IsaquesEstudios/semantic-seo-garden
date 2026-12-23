import { createStart, createMiddleware } from "@tanstack/react-start";

import { SITE } from "./data/site";
import { renderErrorPage } from "./lib/error-page";

const WWW_HOST = `www.${new URL(SITE.url).host}`;

/** Endereços que mudaram: o antigo leva ao novo. */
const MOVIDOS: Record<string, string> = {
  "/servicos/fotografo-de-produtos": "/servicos/fotografia-publicitaria-de-produtos",
};

/** Um só endereço para o Google: www e endereços antigos levam ao endereço atual. */
const enderecoMiddleware = createMiddleware().server(({ next, request }) => {
  const { host, pathname, search } = new URL(request.url);
  const novo = MOVIDOS[pathname.replace(/\/$/, "")];
  if (host !== WWW_HOST && !novo) return next();
  return new Response(null, {
    status: 301,
    headers: { Location: `${SITE.url}${novo ?? pathname}${search}` },
  });
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [enderecoMiddleware, errorMiddleware],
}));
