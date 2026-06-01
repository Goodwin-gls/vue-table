import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";

import { ElementPlusResolver } from "unplugin-vue-components/resolvers";

import vitePluginSingleSpa from "vite-plugin-single-spa";

// https://vite.dev/config/
export default defineConfig({
  base: "http://localhost:5173/",
  plugins: [
    vue(),

    vitePluginSingleSpa({
      type: "mife",
      serverPort: 5173,
      spaEntryPoints: "src/single-spa.ts",
    }),

    AutoImport({
      resolvers: [ElementPlusResolver()],
      imports: ["vue", "pinia"],
      dts: "src/auto-imports.d.ts",
    }),

    Components({
      resolvers: [ElementPlusResolver()],
      dts: "src/components.d.ts",
    }),
  ],

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/variables.scss" as *;`,
      },
    },
  },

  server: {
    port: 5173,

    cors: true,

    proxy: {
      "/workflow": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },

  test: {
    globals: true,
    environment: "happy-dom",
  },
});
