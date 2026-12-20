import { createStart, createMiddleware } from "@tanstack/react-start";

import { SITE } from "./data/site";
import { renderErrorPage } from "./lib/error-page";

const WWW_HOST = `www.${new URL(SITE.url).host}`;

/** Um só endereço para o Google: www leva ao domínio principal. */
const wwwMiddleware = createMiddleware().server(({ next, request }) => {
  const { host, pathname, search } = new URL(request.url);
  if (host !== WWW_HOST) return next();
  return new Response(null, {
    status: 301,
    headers: { Location: `${SITE.url}${pathname}${search}` },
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
  requestMiddleware: [wwwMiddleware, errorMiddleware],
}));
