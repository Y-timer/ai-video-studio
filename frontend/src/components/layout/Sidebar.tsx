/**
 * 左侧固定导航栏。
 *
 * 学习重点：
 * - useNavigate：用代码触发路由跳转，例如 navigate("/create")。
 * - useLocation：读取当前路径，用来判断哪个菜单项应该高亮。
 * - useApp：从全局 Context 里拿 setSettingsOpen，点击设置时打开弹窗。
 * - navigate 的第二个参数可以传 state，在页面之间携带额外数据，
 *   例如首页的“项目/模板”菜单会传 scrollTo，让 App 滚动到对应区块。
 */
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSettingsOpen } = useApp();

  // 当前路径和菜单路径完全一致时才高亮。
  // 详情页 /projects/:id 不在此处高亮，属于预期行为。
  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="#fff" />
          </svg>
        </div>
        <div className="logo-name">
          AIVideo <span>Studio</span>
        </div>
      </div>
      {/* aria-label 帮助屏幕阅读器理解这是一组“主导航”。 */}
      <nav className="nav" aria-label="主导航">
        {/* 首页按钮：当前路径是 "/" 时加 active 类。 */}
        <button
          className={`nav-item${isActive("/") ? " active" : ""}`}
          onClick={() => navigate("/")}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h14V9.5" />
            <path d="M9.5 21v-6h5v6" />
          </svg>
          <span>Home 首页</span>
        </button>
        {/* “项目”不是独立页面，而是回到首页并滚动到 Recent Projects 区块。
            state 里的 scrollTo 会被 App.tsx 的 useEffect 读取。 */}
        <button
          className="nav-item"
          onClick={() => navigate("/", { state: { scrollTo: "recent" } })}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <path d="M3 9h18M8 4v16M16 4v16" />
          </svg>
          <span>Projects 项目</span>
          <span className="badge">24</span>
        </button>
        <button
          className={`nav-item${isActive("/workspace") ? " active" : ""}`}
          onClick={() => navigate("/workspace")}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" />
            <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
          </svg>
          <span>AI Workspace 工作台</span>
        </button>
        <button
          className="nav-item"
          onClick={() => navigate("/", { state: { scrollTo: "templates" } })}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <rect x="3" y="3" width="8" height="8" rx="2" />
            <rect x="13" y="3" width="8" height="8" rx="2" />
            <rect x="3" y="13" width="8" height="8" rx="2" />
            <rect x="13" y="13" width="8" height="8" rx="2" />
          </svg>
          <span>Templates 模板</span>
        </button>
        <button
          className="nav-item"
          onClick={() =>
            navigate("/workspace?tab=assets", { state: { tab: "assets" } })
          }
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="m4 18 5.5-5 3.5 3.5L17 12l3 3.5" />
          </svg>
          <span>Assets 素材库</span>
        </button>
        <div className="nav-label">AI PRODUCTION</div>
        <button
          className={`nav-item${isActive("/agents") ? " active" : ""}`}
          onClick={() => navigate("/agents")}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <circle cx="6" cy="6" r="2.6" />
            <circle cx="18" cy="6" r="2.6" />
            <circle cx="12" cy="18" r="2.6" />
            <path d="M8.3 7.2 10.5 16M15.7 7.2 13.5 16M8.6 6h6.8" />
          </svg>
          <span>AI Agents</span>
        </button>
        <button
          className={`nav-item${isActive("/export") ? " active" : ""}`}
          onClick={() => navigate("/export")}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <path d="M12 3v11M7.5 10 12 14.5 16.5 10" />
            <path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17" />
          </svg>
          <span>Export 导出</span>
        </button>
        <button className="nav-item" id="nav-settings" onClick={() => setSettingsOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M19 12a7 7 0 0 0-.14-1.4l2-1.55-2-3.46-2.36.95A7 7 0 0 0 14.1 5.1L13.7 2.6h-3.4l-.4 2.5a7 7 0 0 0-2.4 1.44l-2.36-.95-2 3.46 2 1.55a7 7 0 0 0 0 2.8l-2 1.55 2 3.46 2.36-.95a7 7 0 0 0 2.4 1.44l.4 2.5h3.4l.4-2.5a7 7 0 0 0 2.4-1.44l2.36.95 2-3.46-2-1.55c.1-.46.14-.93.14-1.4Z" />
          </svg>
          <span>Settings 设置</span>
        </button>
      </nav>

      {/* 侧边栏底部的主操作按钮，固定放在导航下方。 */}
      <Button variant="new" id="btn-new-side" onClick={() => navigate("/create")}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
          <path d="M12 5v14M5 12h14" />
        </svg>
        <span>New Project</span>
      </Button>
      {/* 底部区域：本月生成额度 + 用户信息（目前是静态 mock 数据）。 */}
      <div className="side-foot">
        <div className="usage">
          <div className="usage-top">
            <span>本月生成额度</span>
            <b>68%</b>
          </div>
          <div className="bar">
            <i style={{ width: "68%" }} />
          </div>
        </div>
        <div className="profile">
          <div className="avatar" aria-hidden="true">
            K
          </div>
          <div className="profile-text">
            <div className="profile-name">Kevin</div>
            <div className="profile-plan">Pro Plan · 专业版</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
