import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";

const durations = ["15s", "30s", "60s", "90s"] as const;

const ratios = [
  {
    label: "16:9 横屏",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
        <rect x="2.5" y="6" width="19" height="12" rx="2" />
      </svg>
    ),
  },
  {
    label: "9:16 竖屏",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
      </svg>
    ),
  },
  {
    label: "1:1 方形",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="16" rx="2" />
      </svg>
    ),
  },
];

const styles = [
  { label: "Cinematic 电影感", image: "/assets/torii.jpg", alt: "湖面上的朱红鸟居" },
  { label: "Documentary 纪实", image: "/assets/fisherman.jpg", alt: "晨雾中撒网的渔夫" },
  { label: "Minimal 极简", image: "/assets/minimal-building.jpg", alt: "荒漠中的极简白色建筑" },
  { label: "Anime 动漫", image: "/assets/anime-town.jpg", alt: "动漫风格的山丘与海边小镇" },
  { label: "Realistic 写实", image: "/assets/portrait-neon.jpg", alt: "霓虹光影人像" },
];

export function Create() {
  const navigate = useNavigate();
  const { toast } = useApp();
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState<string>("30s");
  const [ratio, setRatio] = useState("16:9 横屏");
  const [styleIndex, setStyleIndex] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const applyPromptEnhancement = () => {
    const base = prompt.trim();
    const suffix =
      "电影感运镜，黄昏光线，浅景深，4K 高清质感，叙事节奏由舒缓到高潮。";
    const next = base
      ? base.replace(/。?$/, "。") + suffix
      : "一支关于日本春天的电影感旅行短片：从霓虹东京街头出发，途经富士山湖畔，最后停在樱花纷飞的五重塔前。" +
        suffix;
    setPrompt(next);
    toast("AI 已优化你的描述");
  };

  return (
    <section className="page show" id="page-create">
      <div className="create-grid">
        <div>
          <div className="page-head">
            <h1>
              Turn your ideas
              <br />
              into compelling videos.
            </h1>
            <p>Describe your vision, and let AI do the rest. 描述你的想法，剩下的交给 AI。</p>
          </div>
          <div className="field">
            <div className="field-label">Project Prompt · 项目描述</div>
            <div className="prompt-box">
              <textarea
                id="prompt-input"
                maxLength={1000}
                placeholder="A cinematic travel video in Japan… 例如：一支关于日本春天的电影感旅行短片，从东京街头到富士山，再到樱花树下。"
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
              />
              <div className="prompt-foot">
                <button className="ai-hint" id="ai-enhance" type="button" onClick={applyPromptEnhancement}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" />
                  </svg>
                  AI 优化描述
                </button>
                <span className="count">
                  <span id="prompt-count">{prompt.length}</span>/1000
                </span>
              </div>
            </div>
          </div>
          <div className="field">
            <div className="field-label">Duration · 时长</div>
            <div className="chips" data-group="duration">
              {durations.map((value) => (
                <Button
                  key={value}
                  variant="chip"
                  type="button"
                  className={duration === value ? "sel" : ""}
                  onClick={() => setDuration(value)}
                >
                  {value}
                </Button>
              ))}
            </div>
          </div>
          <div className="field">
            <div className="field-label">Aspect Ratio · 画面比例</div>
            <div className="chips" data-group="ratio">
              {ratios.map((item) => (
                <Button
                  key={item.label}
                  variant="chip"
                  type="button"
                  className={ratio === item.label ? "sel" : ""}
                  onClick={() => setRatio(item.label)}
                >
                  {item.icon}
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
          <div className="field">
            <div className="field-label">Style · 视觉风格</div>
            <div className="style-grid" id="style-grid">
              {styles.map((item, index) => (
                <button
                  key={item.label}
                  className={`style-card${styleIndex === index ? " sel" : ""}`}
                  type="button"
                  onClick={() => setStyleIndex(index)}
                >
                  <img src={item.image} alt={item.alt} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <div className="field-label">
              Reference Image · 参考图 <span>可选，帮助 AI 对齐画面风格</span>
            </div>
            <button
              className="upload"
              id="upload-btn"
              type="button"
              onClick={() => fileInputRef.current?.click()}
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7">
                <path d="M12 16V4m0 0 4 4m-4-4L8 8" />
                <path d="M4 16v3.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V16" />
              </svg>{" "}
              <span id="upload-text">
                {fileName ? (
                  <>
                    已选择参考图：<span className="file-name">{fileName}</span>
                  </>
                ) : (
                  "点击上传参考图，或把图片拖到这里"
                )}
              </span>
              <small>PNG / JPG，最大 20MB</small>
            </button>
            <input
              type="file"
              id="upload-input"
              accept="image/*"
              hidden
              ref={fileInputRef}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  setFileName(file.name);
                  toast("参考图已添加");
                }
              }}
            />
          </div>
          <Button
            variant="generate"
            id="btn-generate"
            type="button"
            onClick={() => {
              navigate("/agents");
              toast("项目已创建，AI Agent 工作流已启动");
            }}
          >
            Generate Project · 生成项目
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2">
              <path d="M4 12h16m-6-6 6 6-6 6" />
            </svg>
          </Button>
        </div>
        <div className="create-side">
          <div className="torii-panel">
            <img src="/assets/torii.jpg" alt="黄昏湖面上朱红鸟居与樱花的倒影" />
            <div className="cap">
              <b>风格预览 · Cinematic</b>鸟居 · 湖面倒影 · 黄昏粉紫色调
            </div>
          </div>
          <div className="suggest">
            <h3>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" />
              </svg>
              AI Suggestions
            </h3>
            <ul>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8.5 12.2 2.4 2.4 4.6-5" />
                </svg>
                试试电影感风格，叙事张力会更强。
                <button
                  type="button"
                  data-apply-style="0"
                  onClick={() => {
                    setStyleIndex(0);
                    toast("已应用 Cinematic 电影感风格");
                  }}
                >
                  应用
                </button>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5M12 16.5v.01" />
                </svg>
                旅行题材用 16:9 横屏，画面更有呼吸感。
                <button
                  type="button"
                  id="apply-ratio"
                  onClick={() => {
                    setRatio("16:9 横屏");
                    toast("已应用 16:9 横屏");
                  }}
                >
                  应用
                </button>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.8">
                  <path d="M12 8v5l3 2" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
                30 秒适合 3–4 个场景，节奏刚好。
                <button
                  type="button"
                  id="apply-duration"
                  onClick={() => {
                    setDuration("30s");
                    toast("已应用 30s 时长");
                  }}
                >
                  应用
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
