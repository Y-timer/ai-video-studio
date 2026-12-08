import { useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { projects, templates } from "@/data";

export function Dashboard() {
  const navigate = useNavigate();
  const { search } = useApp();
  const q = search.trim().toLowerCase();
  const visibleProjects = projects.filter(
    (project) => !q || project.searchTitle.toLowerCase().includes(q),
  );

  return (
    <section className="page show" id="page-dashboard">
      <div className="hero">
        <img
          className="bg"
          src="/assets/hero-astronaut.jpg"
          alt="宇航员漂浮在太空中，面罩映着地球与日出"
        />
        <div className="hero-body">
          <h1>
            Create stunning videos
            <br />
            with <span className="grad-text">AI agents.</span>
          </h1>
          <p>从一句想法到最终成片 —— 剧本、分镜、画面与剪辑，全部由 AI Agent 协作完成。</p>
          <div className="hero-actions">
            <button className="btn-white" onClick={() => navigate("/create")}>
              Start Creating
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 12h16m-6-6 6 6-6 6" />
              </svg>
            </button>
            <button className="btn-play-ghost" onClick={() => navigate("/export")}>
              <span className="play-circle">
                <svg width="10" height="10" viewBox="0 0 24 24">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="#fff" />
                </svg>
              </span>
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <div>
            <div className="stat-num">24</div>
            <div className="stat-label">Total Projects · 项目总数</div>
          </div>
          <div className="stat-ic">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <path d="M3 9h18M8 4v16M16 4v16" />
            </svg>
          </div>
        </div>
        <div className="stat">
          <div>
            <div className="stat-num">120+</div>
            <div className="stat-label">Videos Created · 已生成视频</div>
          </div>
          <div className="stat-ic indigo">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <path d="M10 8.5v7l6-3.5-6-3.5Z" />
            </svg>
          </div>
        </div>
        <div className="stat">
          <div>
            <div className="stat-num">98%</div>
            <div className="stat-label">Success Rate · 生成成功率</div>
          </div>
          <div className="stat-ic green">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <path d="M4 19V10M10 19V5M16 19v-8M22 19H2" />
            </svg>
          </div>
        </div>
      </div>

      <div className="section-head" id="recent">
        <h2>Recent Projects · 最近项目</h2>
        <button onClick={() => navigate("/create")}>
          View all
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 12h16m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className="cards" id="project-cards">
        {visibleProjects.map((project) => (
          <button
            key={project.id}
            className="proj-card"
            onClick={() => navigate("/workspace")}
            data-title={project.searchTitle}
          >
            <div className="proj-thumb">
              <img src={project.image} alt={project.alt} />
              <span className="dur">{project.duration}</span>
              <span className="hover-play">
                <span>
                  <svg width="17" height="17" viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
                  </svg>
                </span>
              </span>
            </div>
            <div className="proj-meta">
              <div className="proj-title">{project.title}</div>
              <div className="proj-sub">
                <span>{project.time}</span>
                <span className={`chip ${project.status}`}>{project.statusLabel}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
      <div
        className="empty-note"
        id="no-result"
        style={{ display: q && visibleProjects.length === 0 ? "block" : "none" }}
      >
        没有找到匹配的项目，换个关键词试试。
      </div>

      <div className="section-head" id="templates">
        <h2>Templates · 常用模板</h2>
        <button onClick={() => navigate("/create")}>
          Browse all
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 12h16m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className="cards">
        {templates.map((template) => (
          <button key={template.tag} className="tpl-card" onClick={() => navigate("/create")}>
            <img src={template.image} alt={template.alt} />
            <span className="tpl-tag">{template.tag}</span>
            <span className="tpl-info">
              <b>{template.title}</b>
              <span>{template.subtitle}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
