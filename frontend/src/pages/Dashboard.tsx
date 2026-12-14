/**
 * Dashboard 首页。
 *
 * 包含三块内容：
 * 1. Hero 欢迎区（大图 + 主按钮）
 * 2. 统计卡片（目前是静态 mock 数字）
 * 3. Recent Projects 项目列表 + Templates 模板区
 *
 * 学习重点：
 * - useNavigate：点击按钮时进行编程式跳转。
 * - useApp：从全局 Context 读取搜索词和项目列表。
 * - 派生数据：visibleProjects 是由 search + projects 计算出来的，
 *   不需要为“过滤后的列表”再单独建一个 state。
 * - 列表渲染：用 map 把数组变成 JSX，每一项必须有稳定唯一的 key。
 */
import { useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { templates } from "@/data";

export function Dashboard() {
  const navigate = useNavigate();
  // search 来自顶部栏，projects 来自全局项目状态（新建项目会插入这里）。
  const { search, projects } = useApp();

  // 把搜索词转成小写并去掉首尾空格，方便大小写不敏感匹配。
  const q = search.trim().toLowerCase();
  // 派生数据：没有搜索词时显示全部；有搜索词时按 searchTitle 过滤。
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
          <p>
            从一句想法到最终成片 —— 剧本、分镜、画面与剪辑，全部由 AI Agent
            协作完成。
          </p>
          <div className="hero-actions">
            <button className="btn-white" onClick={() => navigate("/create")}>
              Start Creating
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M4 12h16m-6-6 6 6-6 6" />
              </svg>
            </button>
            <button
              className="btn-play-ghost"
              onClick={() => navigate("/export")}
            >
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

      {/* 统计卡片：数字目前写死，仅为视觉 mock；接后端后再换成真实统计。 */}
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
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 12h16m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>
      {/* 项目卡片列表：visibleProjects 变化时，React 会重新渲染这一块。 */}
      <div className="cards" id="project-cards">
        {visibleProjects.map((project) => (
          // key 用项目 id，帮助 React 识别每个列表项的身份；
          // 点击卡片跳转到 /projects/:id 详情页。
          <button
            key={project.id}
            className="proj-card"
            onClick={() => navigate(`/projects/${project.id}`)}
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
                <span className={`chip ${project.status}`}>
                  {project.statusLabel}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* 空状态提示：只有当用户输入了搜索词且过滤结果为空时才显示。 */}
      <div
        className="empty-note"
        id="no-result"
        style={{
          display: q && visibleProjects.length === 0 ? "block" : "none",
        }}
      >
        没有找到匹配的项目，换个关键词试试。
      </div>

      <div className="section-head" id="templates">
        <h2>Templates · 常用模板</h2>
        <button onClick={() => navigate("/create")}>
          Browse all
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 12h16m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>
      {/* 模板区：结构与项目卡片类似，只是数据来自 templates。 */}
      <div className="cards">
        {templates.map((template) => (
          <button
            key={template.tag}
            className="tpl-card"
            onClick={() => navigate("/create")}
          >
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
