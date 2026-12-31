import { bindings, defineConfig } from "cf/config";

export default defineConfig((ctx) => ({
  worker: {
    name: "cicada-cinema",
    compatibilityDate: "2025-12-19",
    compatibilityFlags: ["nodejs_compat"],
    // Pair with `trailingSlash: "never"` in astro.config.mjs
    assets: { htmlHandling: "drop-trailing-slash" },
    observability: { enabled: true },
    env: {
      ASSETS: bindings.assets(),
      PAGE_ARCHIVE_ENABLED: bindings.text("false"),
      SESSION: bindings.kv({
        // Separate namespace so preview branches never touch production sessions
        id: ctx.isPreview
          ? "0081eb78430945d0be7d9e3143ad9e14"
          : "161f170c4d6a456c8bf56bf57d8b9ef1",
      }),
    },
  },
}));
