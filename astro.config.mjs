import { defineConfig, envField, fontProviders } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare({
    imageService: "passthrough",
    prerenderEnvironment: "node",
  }),
  integrations: [react()],
  env: {
    schema: {
      PAGE_ARCHIVE_ENABLED: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
      PAGE_GET_INVOLVED_ENABLED: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
      PAGE_CONTACT_ENABLED: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
      SECTION_BEFORE_YOU_GO_ENABLED: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ["astro/assets/services/noop"],
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Reuben",
      cssVariable: "--font-reuben",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/reuben/Reuben.woff2"],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Florensans",
      cssVariable: "--font-florensans",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/florensans/Florensans-Regular.woff2"],
          },
        ],
      },
    },
  ],
});
