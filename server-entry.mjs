// Production HTTP server for Coolify / Docker.
// Serves built client assets from dist/client and forwards everything else
// to the TanStack Start SSR fetch handler in dist/server/server.js.
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { createServer } from "node:http";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const CLIENT_DIR = join(__dirname, "dist", "client");
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";

const serverModulePath = existsSync(join(__dirname, "dist", "server", "server.js"))
  ? join(__dirname, "dist", "server", "server.js")
  : join(__dirname, "dist", "server", "index.js");

const { default: ssr } = await import(serverModulePath.replace(/\\/g, "/"));

const MIME = {
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function tryStaticFile(urlPath) {
  // Normalize and prevent path traversal
  const safe = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const full = join(CLIENT_DIR, safe);
  if (!full.startsWith(CLIENT_DIR)) return null;
  try {
    const stat = statSync(full);
    if (stat.isFile()) return { full, size: stat.size };
  } catch {}
  return null;
}

function nodeReqToWebRequest(req) {
  const proto = (req.headers["x-forwarded-proto"] || "http").toString().split(",")[0];
  const host = req.headers["x-forwarded-host"] || req.headers.host || `localhost:${PORT}`;
  const url = `${proto}://${host}${req.url}`;
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (Array.isArray(v)) v.forEach((vv) => headers.append(k, vv));
    else if (v !== undefined) headers.set(k, String(v));
  }
  const init = { method: req.method, headers };
  if (req.method && !["GET", "HEAD"].includes(req.method)) {
    init.body = Readable.toWeb(req);
    init.duplex = "half";
  }
  return new Request(url, init);
}

async function writeWebResponse(res, webRes) {
  res.statusCode = webRes.status;
  webRes.headers.forEach((v, k) => res.setHeader(k, v));
  if (!webRes.body) return res.end();
  const reader = webRes.body.getReader();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    res.write(value);
  }
  res.end();
}

const server = createServer(async (req, res) => {
  try {
    // 1. Try static client asset
    if (req.method === "GET" || req.method === "HEAD") {
      const urlPath = req.url.split("?")[0];
      const hit = tryStaticFile(urlPath === "/" ? "/index.html" : urlPath);
      if (hit) {
        const mime = MIME[extname(hit.full).toLowerCase()] || "application/octet-stream";
        res.setHeader("content-type", mime);
        res.setHeader("content-length", hit.size);
        if (urlPath.startsWith("/assets/")) {
          res.setHeader("cache-control", "public, max-age=31536000, immutable");
        }
        if (req.method === "HEAD") return res.end();
        return createReadStream(hit.full).pipe(res);
      }
    }
    // 2. Fall through to SSR
    const webReq = nodeReqToWebRequest(req);
    const webRes = await ssr.fetch(webReq, process.env, {});
    await writeWebResponse(res, webRes);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("content-type", "text/plain; charset=utf-8");
    }
    res.end("Internal Server Error");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
