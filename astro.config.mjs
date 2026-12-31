import { defineConfig, envField, fontProviders } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Production origin: canonical URLs, Open Graph URLs and the sitemap use it.
  site: "https://cicadacinema.com",
  // Pair with `htmlHandling: "drop-trailing-slash"` in cloudflare.config.ts,
  // which makes Cloudflare serve the prerendered pages without a slash too.
  trailingSlash: "never",
  adapter: cloudflare({
    imageService: "passthrough",
    prerenderEnvironment: "node",
  }),
  integrations: [
    react(),
    sitemap({
      // /archive is server-rendered and 404s while PAGE_ARCHIVE_ENABLED is
      // false (set in cloudflare.config.ts). Drop this filter when it's on.
      filter: (page) => !page.endsWith("/archive"),
    }),
  ],
  env: {
    schema: {
      PAGE_ARCHIVE_ENABLED: envField.boolean({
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
    {
      provider: fontProviders.local(),
      name: "Gill Sans",
      cssVariable: "--font-gill-sans",
      fallbacks: ["Gill Sans MT", "Calibri", "Trebuchet MS", "sans-serif"],
      options: {
        variants: [
          {
            weight: 300,
            style: "normal",
            src: ["./src/assets/fonts/gill-sans/GillSansMTStd-Light.woff2"],
          },
          {
            weight: 300,
            style: "italic",
            src: [
              "./src/assets/fonts/gill-sans/GillSansMTStd-LightItalic.woff2",
            ],
          },
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/gill-sans/GillSansMTStd-Book.woff2"],
          },
          {
            weight: 400,
            style: "italic",
            src: [
              "./src/assets/fonts/gill-sans/GillSansMTStd-BookItalic.woff2",
            ],
          },
          {
            weight: 500,
            style: "normal",
            src: ["./src/assets/fonts/gill-sans/GillSansMTStd-Medium.woff2"],
          },
          {
            weight: 500,
            style: "italic",
            src: [
              "./src/assets/fonts/gill-sans/GillSansMTStd-MediumItalic.woff2",
            ],
          },
          {
            weight: 700,
            style: "normal",
            src: ["./src/assets/fonts/gill-sans/GillSansMTStd-Bold.woff2"],
          },
          {
            weight: 700,
            style: "italic",
            src: [
              "./src/assets/fonts/gill-sans/GillSansMTStd-BoldItalic.woff2",
            ],
          },
          {
            weight: 900,
            style: "normal",
            src: ["./src/assets/fonts/gill-sans/GillSansMTStd-Heavy.woff2"],
          },
          {
            weight: 900,
            style: "italic",
            src: [
              "./src/assets/fonts/gill-sans/GillSansMTStd-HeavyItalic.woff2",
            ],
          },
        ],
      },
    },
  ],
});
