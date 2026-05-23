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
RUN bun run build

# Stage 2: runtime (smaller image, only what's needed)
FROM oven/bun:1.1-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server-entry.mjs ./server-entry.mjs
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["bun", "run", "server-entry.mjs"]
