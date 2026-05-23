# Multi-stage build for TanStack Start app
# Stage 1: build
FROM oven/bun:1.1-alpine AS builder
WORKDIR /app

# Install deps
COPY package.json bun.lock* bun.lockb* ./
RUN bun install --frozen-lockfile || bun install

# Build the app
COPY . .
RUN bun run build

# Stage 2: runtime
FROM oven/bun:1.1-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

# Copy only what's needed at runtime
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server-entry.mjs ./server-entry.mjs
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["bun", "run", "server-entry.mjs"]
