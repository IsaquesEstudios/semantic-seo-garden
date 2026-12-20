# Multi-stage build for TanStack Start app (Node/Bun on Debian)
# Debian slim is used instead of Alpine because most native deps
# (rollup, lightningcss, esbuild, etc.) ship prebuilt glibc binaries,
# which makes `bun install` dramatically faster and more reliable.

# Stage 1: build
FROM oven/bun:1.1-slim AS builder
WORKDIR /app

# Install deps first (better layer caching)
COPY package.json bun.lock* bun.lockb* ./
RUN bun install --frozen-lockfile || bun install

# Build the app
COPY . .
# Without this, Nitro builds for Cloudflare (Lovable's default target).
ENV NITRO_PRESET=node-server
RUN bun run build

# Stage 2: runtime (smaller image, only what's needed)
# Node, because Bun 1.1 fails to parse the bundled React server code.
FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

# .output is self-contained: server, public files and bundled dependencies.
COPY --from=builder /app/.output ./.output

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
