/**
 * 应用入口文件（entry）。
 *
 * React 应用的启动链路：
 *   index.html 里的 <div id="root">
 *     -> createRoot(...) 创建 React 根
 *     -> StrictMode 开启开发期检查
 *     -> BrowserRouter 让整个应用支持 URL 路由
 *     -> AppProvider 提供跨页面共享的全局状态
 *     -> App 渲染具体页面
 *
 * 学习重点：
 * - React 18+ 使用 createRoot 挂载应用，不再使用旧的 ReactDOM.render。
 * - StrictMode 只在开发环境做额外检查（例如提示副作用写法问题），不会渲染额外 DOM。
 * - BrowserRouter 基于 History API，切换路由时不会刷新整个页面。
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AppProvider } from "./app-context";
import "./index.css";

// 末尾的 `!` 是 TypeScript 非空断言：我们确认 index.html 中一定存在 id="root" 的节点。
createRoot(document.getElementById("root")!).render(
  // StrictMode 帮助发现不规范的副作用；开发环境下部分逻辑会执行两次，这是正常现象。
  <StrictMode>
    {/* BrowserRouter 监听地址栏变化，让 /create、/workspace 等路径对应不同页面。 */}
    <BrowserRouter>
      {/* AppProvider 放在路由外层，所有页面都能通过 useApp() 读取全局状态。 */}
      <AppProvider>
        <App />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
);
