/**
 * AI Agent 工作流页面。
 *
 * 这个页面用一个定时器模拟“任务进度自动增长”，适合学习：
 * - useState：保存当前任务百分比。
 * - useEffect：组件挂载后启动 setInterval。
 * - 清理函数：组件卸载时清除定时器，避免后台继续执行。
 * - 函数式 setState：setTaskPct((value) => ...) 保证拿到最新值。
 */
import { useEffect, useState } from "react";

export function Agents() {
  // 当前任务进度，初始 68%。
  const [taskPct, setTaskPct] = useState(68);

  // 每 2.4 秒把进度加 1，最多到 92%。
  // return 的函数是 effect 的清理函数，会在组件卸载时执行。
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTaskPct((value) => (value < 92 ? value + 1 : value));
    }, 2400);
    return () => window.clearInterval(timer);
  }, []); // 空依赖数组表示只在挂载时执行一次

  return (
    <section className="page show" id="page-agents">
      <div className="page-head">
        <h1 style={{ fontSize: "26px" }}>AI Production Workflow</h1>
        <p>Our agents are working together to bring your idea to life. 六个 Agent 正在协作把你的想法变成成片。</p>
      </div>
      {/* Agent 流水线：6 个卡片用 CSS flex 横向排列，窄屏时自动换行。 */}
      <div className="flow" id="agent-flow">
        <div className="agent">
          <div className="a-ic">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M8.5 12h7M8.5 8.8h7M8.5 15.2h4" />
            </svg>
            <span className="a-badge ok">✓</span>
          </div>
          <b>Planner Agent</b>
          <p>拆解主题，规划叙事结构与镜头节奏。</p>
          <div className="a-status ok">● Completed</div>
          <div className="bar">
            <i style={{ width: "100%" }} />
          </div>
        </div>
        <div className="connector done" />
        <div className="agent">
          <div className="a-ic">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.7A1.7 1.7 0 0 0 5 19.7v-15.2Z" />
              <path d="M5 18.5A1.5 1.5 0 0 1 6.5 17H19v4H6.5" />
              <path d="M9 7.5h6" />
            </svg>
            <span className="a-badge ok">✓</span>
          </div>
          <b>Script Writer</b>
          <p>撰写旁白脚本与分场景文案。</p>
          <div className="a-status ok">● Completed</div>
          <div className="bar">
            <i style={{ width: "100%" }} />
          </div>
        </div>
        <div className="connector done" />
        <div className="agent running">
          <div className="a-ic">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="M3 10h18M8 5v14M16 5v14" />
            </svg>
            <span className="a-badge run">3</span>
          </div>
          <b>Storyboard Agent</b>
          <p>生成分镜画面与镜头运动设计。</p>
          <div className="a-status run">
            <span className="pulse" />
            Running…
          </div>
          <div className="bar">
            <i id="story-bar" style={{ width: `${taskPct}%` }} />
          </div>
        </div>
        <div className="connector" />
        <div className="agent">
          <div className="a-ic">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <circle cx="9" cy="10" r="1.6" />
              <path d="m4 18 5.5-5 3.5 3.5L17 12l3 3.5" />
            </svg>
            <span className="a-badge wait">4</span>
          </div>
          <b>Visual Agent</b>
          <p>生成每个镜头的高清画面素材。</p>
          <div className="a-status wait">○ Pending</div>
          <div className="bar">
            <i style={{ width: "0%" }} />
          </div>
        </div>
        <div className="connector" />
        <div className="agent">
          <div className="a-ic">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <path d="m6 4-2.5 5L6 14M18 4l2.5 5L18 14M8 19h8" />
            </svg>
            <span className="a-badge wait">5</span>
          </div>
          <b>Video Editor Agent</b>
          <p>剪辑合成、转场、字幕与配乐对齐。</p>
          <div className="a-status wait">○ Pending</div>
          <div className="bar">
            <i style={{ width: "0%" }} />
          </div>
        </div>
        <div className="connector" />
        <div className="agent">
          <div className="a-ic">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8M8.5 11.2l2 2 3.5-4" />
            </svg>
            <span className="a-badge wait">6</span>
          </div>
          <b>Reviewer Agent</b>
          <p>检查画质、节奏与脚本一致性。</p>
          <div className="a-status wait">○ Pending</div>
          <div className="bar">
            <i style={{ width: "0%" }} />
          </div>
        </div>
      </div>
      {/* 下半部分：左侧当前任务/日志，右侧最新画面/流水线概览。 */}
      <div className="agents-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Current Task：进度条宽度和百分比都来自 taskPct。 */}
          <div className="panel">
            <h3>Current Task · 当前任务</h3>
            <div className="sub">由 Storyboard Agent 执行</div>
            <div className="task-row">
              <b>Generating scene visuals… 正在生成分镜画面</b>
              <span className="pct" id="task-pct">
                {taskPct}%
              </span>
            </div>
            <div className="bar" style={{ marginTop: "10px", height: "8px" }}>
              <i id="task-bar" style={{ width: `${taskPct}%` }} />
            </div>
            <div className="task-meta">
              <span>已生成 5 / 8 个镜头</span>
              <span>预计剩余 ~1 min</span>
              <span>模型 AIVideo Gen-3</span>
            </div>
          </div>
          {/* Activity Log：目前是静态日志示例，真实项目里通常由 WebSocket 推送。 */}
          <div className="panel">
            <h3>Activity Log · 执行日志</h3>
            <div className="sub">Agent 的每一步都在这里实时记录</div>
            <div className="log">
              <div className="log-item">
                <span className="log-dot" style={{ background: "var(--accent)" }} />
                <span>
                  <b>Storyboard Agent</b> started generating scenes
                </span>
                <time>2:14 PM</time>
              </div>
              <div className="log-item">
                <span className="log-dot" style={{ background: "var(--success)" }} />
                <span>
                  <b>Script Writer</b> completed · 4 个场景旁白已就绪
                </span>
                <time>2:12 PM</time>
              </div>
              <div className="log-item">
                <span className="log-dot" style={{ background: "var(--success)" }} />
                <span>
                  <b>Planner Agent</b> finished planning · 叙事结构已确认
                </span>
                <time>2:10 PM</time>
              </div>
              <div className="log-item">
                <span className="log-dot" style={{ background: "#52525B" }} />
                <span>
                  项目 <b>Japan Travel Vlog</b> 已创建，工作流启动
                </span>
                <time>2:09 PM</time>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="side-img">
            <img src="/assets/city-dusk.jpg" alt="黄昏中的城市天际线与河面倒影" />
            <div className="cap">
              <b>最新生成画面</b>Scene 5 · City at Dusk — 等待 Reviewer 审核
            </div>
          </div>
          <div className="panel">
            <h3>流水线概览</h3>
            <div className="sub">Japan Travel Vlog · 30s · 16:9</div>
            <div className="kv">
              <span>已完成环节</span>
              <b>2 / 6</b>
            </div>
            <div className="kv">
              <span>进行中</span>
              <b>Storyboard · {taskPct}%</b>
            </div>
            <div className="kv">
              <span>总耗时</span>
              <b>5 分 12 秒</b>
            </div>
            <div className="kv" style={{ borderBottom: 0 }}>
              <span>失败重试</span>
              <b>0 次</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
