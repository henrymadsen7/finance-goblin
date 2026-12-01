import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  envDir: false,
  server: {
    host: "127.0.0.1",
    fs: {
      deny: [
        "**/.local/**",
        "**/.git/**",
        "**/.ssh/**",
        "**/.npmrc",
        "**/.env*",
        "**/*.{pem,crt,key,pfx,p12,sqlite,db}",
        "**/vault.key*",
      ],
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes("/three/") ? "three" : undefined),
      },
    },
  },
});
