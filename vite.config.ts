import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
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
