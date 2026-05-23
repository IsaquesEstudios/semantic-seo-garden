import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Disable Cloudflare plugin so the build produces a portable SSR bundle
// that can run on Node/Bun (e.g. inside a Docker container on Coolify).
export default defineConfig({
  cloudflare: false,
  vite: {
    server: {
      watch: {
        ignored: ["**/routeTree.gen.ts"],
      },
    },
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});
