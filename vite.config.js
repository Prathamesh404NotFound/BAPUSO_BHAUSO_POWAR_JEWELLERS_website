import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: "0.0.0.0", port: 3000, strictPort: true, allowedHosts: ["3000-ic5bkspolm3pggdo6877m-082b6382.sg2.manus.computer"] },
  preview: { host: "0.0.0.0", port: 3000, strictPort: true },
});
