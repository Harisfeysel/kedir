import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },

  nitro: {
  preset: "vercel",
},

  vite: {
    ssr: {
      noExternal: [
        "@supabase/supabase-js",
        "@supabase/auth-js",
        "@supabase/postgrest-js",
        "@supabase/realtime-js",
        "@supabase/storage-js",
        "tslib",
      ],
    },
  },
});
