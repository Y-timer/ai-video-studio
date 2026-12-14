/**
 * 应用主布局与路由配置。
 *
 * 页面结构：
 *   .app
 *   ├── <Sidebar />      左侧固定导航
 *   └── .main
 *       ├── <Topbar />   顶部标题、搜索、通知
 *       └── <Routes />   根据 URL 渲染对应页面
 *
 * 学习重点：
 * - <Routes>/<Route>：React Router 的路由表，path 匹配地址栏后渲染 element。
 * - useLocation：读取当前路由信息（路径、state 等）。
 * - useEffect：路由变化时执行副作用，例如回到页面顶部。
 * - 布局组件放在 <Routes> 外面，切换页面时 Sidebar/Topbar 不会重新挂载。
 */
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { SettingsDialog } from "@/components/layout/SettingsDialog";
import { Dashboard } from "@/pages/Dashboard";
import { Create } from "@/pages/Create";
import { Workspace } from "@/pages/Workspace";
import { Agents } from "@/pages/Agents";
import { Export } from "@/pages/Export";
import { ProjectDetail } from "./pages/ProjectDetail";

export default function App() {
  const location = useLocation();

  // 每次切换路由时：
  // 1. 先把页面滚回顶部；
  // 2. 如果路由 state 里带了 scrollTo，就滚动到对应区块（首页的“最近项目/模板”）。
  // 依赖数组 [location.key, location.state] 表示这两个值变化时才重新执行。
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (scrollTo) {
      const timer = window.setTimeout(() => {
        document
          .getElementById(scrollTo)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      // 清理函数：如果 60ms 内又切换了路由，取消上一次滚动，避免滚动错位置。
      return () => window.clearTimeout(timer);
    }
  }, [location.key, location.state]);

  return (
    <>
      <div className="app">
        {/* 侧边栏在所有页面都显示，所以放在 Routes 外面。 */}
        <Sidebar />
        <div className="main">
          {/* 顶部栏也属于全局布局。 */}
          <Topbar />
          <Routes>
            {/* 首页：Dashboard */}
            <Route path="/" element={<Dashboard />} />
            {/* 新建项目页 */}
            <Route path="/create" element={<Create />} />
            {/* 项目详情占位页：:id 是动态参数，由 useParams 读取 */}
            <Route path="/projects/:id" element={<ProjectDetail />} />
            {/* 工作台 */}
            <Route path="/workspace" element={<Workspace />} />
            {/* AI Agent 工作流 */}
            <Route path="/agents" element={<Agents />} />
            {/* 导出页 */}
            <Route path="/export" element={<Export />} />
            {/* 兜底：地址不存在时回到首页 */}
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </div>
      </div>

      {/* 设置弹窗放在最外层，这样任何页面都可以打开它。 */}
      <SettingsDialog />
    </>
  );
}
