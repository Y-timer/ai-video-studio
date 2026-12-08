import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";

const titles: Record<string, [string, string]> = {
  "/": ["Creative Dashboard", "欢迎回来，Kevin"],
  "/create": ["New Video · 新建视频", "从一句话开始创作"],
  "/workspace": ["AI Workspace · 制作工作台", "Japan Travel Vlog"],
  "/agents": ["AI Agents · 工作流", "Japan Travel Vlog 正在生成"],
  "/export": ["Preview & Export · 导出", "Japan Travel Vlog · Final Cut"],
};

export function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { search, setSearch } = useApp();
  const [bellOpen, setBellOpen] = useState(false);
  const [dotVisible, setDotVisible] = useState(true);
  const bellRef = useRef<HTMLDivElement>(null);

  const [title, subtitle] = titles[location.pathname] ?? titles["/"];

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(event.target as Node)) {
        setBellOpen(false);
      }
    };
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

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
            <b>Japan Travel Vlog 渲染完成</b>1080p 成片已生成，可前往导出页下载。
            <br />
            <span style={{ color: "var(--muted)" }}>12 分钟前</span>
          </div>
        </div>
        <div className="bell-item">
          <span className="log-dot" style={{ background: "var(--accent)" }} />
          <div>
            <b>Storyboard Agent 已完成分镜</b>Product Launch Video 的 8 个镜头等待你确认。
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
