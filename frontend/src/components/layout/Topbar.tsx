/**
 * 顶部栏：页面标题、全局搜索框、通知气泡、新建按钮。
 *
 * 学习重点：
 * - useLocation：根据当前路径显示不同标题。
 * - useApp：搜索关键词放在全局 Context，Dashboard 会用它过滤项目列表。
 * - useRef + useEffect：实现“点击通知按钮以外的地方自动关闭弹层”。
 * - 受控输入：input 的 value 来自 state，onChange 时更新 state。
 * - event.stopPropagation()：阻止点击事件冒泡到 document，避免刚打开就被关掉。
 */
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";

// 路由路径 -> [标题, 副标题] 的映射表。
// Record<string, [string, string]> 表示键是字符串、值是包含两个字符串的元组。
const titles: Record<string, [string, string]> = {
  "/": ["Creative Dashboard", "欢迎回来，Kevin"],
  "/create": ["New Video · 新建视频", "从一句话开始创作"],
  "/workspace": ["AI Workspace · 制作工作台", "Japan Travel Vlog"],
  "/agents": ["AI Agents · 工作流", "Japan Travel Vlog 正在生成"],
  "/export": ["Preview & Export · 导出", "Japan Travel Vlog · Final Cut"],
  "/projects/:id": ["Project Detail · 项目详情", "查看项目基础信息"],
};

export function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { search, setSearch } = useApp();
  const [bellOpen, setBellOpen] = useState(false); // 通知气泡是否展开
  const [dotVisible, setDotVisible] = useState(true); // 未读红点是否显示
  // bellRef 指向通知区域的 DOM，用来判断点击是否发生在区域外。
  const bellRef = useRef<HTMLDivElement>(null);

  // 详情页的路径是动态的 /projects/123，无法直接用完整路径查表，
  // 所以统一映射到 "/projects/:id" 这个 key。
  const titleKey = location.pathname.startsWith("/projects/")
    ? "/projects/:id"
    : location.pathname;

  // 找不到对应标题时回退到首页标题。
  const [title, subtitle] = titles[titleKey] ?? titles["/"];

  // 在 document 上监听点击：如果点击位置不在通知区域内，就收起通知气泡。
  // 返回的函数会在组件卸载时移除监听，防止内存泄漏。
  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(event.target as Node)) {
        setBellOpen(false);
      }
    };
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  // 搜索框输入时：同步到全局状态；如果当前不在首页，自动跳回首页查看结果。
  const handleSearch = (value: string) => {
    setSearch(value);
    if (value.trim() && location.pathname !== "/") {
      navigate("/");
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-title">
        <span id="top-title">{title}</span>
        <small id="top-sub">{subtitle}</small>
      </div>
      {/* 用 label 包住输入框，点击放大镜图标也能聚焦到 input。 */}
      <label className="search">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.8-3.8" />
        </svg>
        <input
          id="search-input"
          type="search"
          placeholder="搜索项目…"
          aria-label="搜索项目"
          value={search}
          onChange={(event) => handleSearch(event.target.value)}
        />
      </label>
      <div ref={bellRef} style={{ display: "flex" }}>
        <button
          className="icon-btn"
          id="bell-btn"
          aria-label="通知"
          onClick={(event) => {
            event.stopPropagation();
            setBellOpen((open) => !open);
            setDotVisible(false);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <path d="M6 9.5a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 13.5 6 9.5" />
            <path d="M10 19a2.2 2.2 0 0 0 4 0" />
          </svg>
          {dotVisible && <span className="dot" aria-hidden="true" />}
        </button>
      </div>
      <button className="top-avatar" aria-label="我的账号">
        K
      </button>
      <Button id="btn-new-top" onClick={() => navigate("/create")}>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2">
          <path d="M12 5v14M5 12h14" />
        </svg>
        <span className="hide-sm">新建视频</span>
      </Button>
      {/* 通知气泡：open 类控制显示/隐藏，内容目前是静态示例。 */}
      <div
        className={`bell-pop${bellOpen ? " open" : ""}`}
        id="bell-pop"
        role="dialog"
        aria-label="通知列表"
        onClick={(event) => event.stopPropagation()}
      >
        <h4>通知</h4>
        <div className="bell-item">
          <span className="log-dot" style={{ background: "var(--success)" }} />
          <div>
            <b>Japan Travel Vlog 渲染完成</b>1080p
            成片已生成，可前往导出页下载。
            <br />
            <span style={{ color: "var(--muted)" }}>12 分钟前</span>
          </div>
        </div>
        <div className="bell-item">
          <span className="log-dot" style={{ background: "var(--accent)" }} />
          <div>
            <b>Storyboard Agent 已完成分镜</b>Product Launch Video 的 8
            个镜头等待你确认。
            <br />
            <span style={{ color: "var(--muted)" }}>1 小时前</span>
          </div>
        </div>
        <div className="bell-item">
          <span className="log-dot" style={{ background: "var(--warning)" }} />
          <div>
            <b>额度提醒</b>本月生成额度已使用 68%。
            <br />
            <span style={{ color: "var(--muted)" }}>昨天</span>
          </div>
        </div>
      </div>
    </header>
  );
}
