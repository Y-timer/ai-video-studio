/**
 * Vite 开发与构建配置。
 *
 * 学习重点：
 * - plugins：Vite 通过插件支持 JSX/TSX，React 插件负责 Fast Refresh（热更新）。
 * - resolve.alias：把 "@/xxx" 映射到 "src/xxx"，避免写很深的相对路径 ../../../。
 * - server：开发服务器监听地址和端口，npm run dev 时生效。
 */
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // __dirname 是当前配置文件所在目录，即 frontend/。
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
