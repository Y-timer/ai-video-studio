/**
 * 预览与导出页。
 *
 * 学习重点：
 * - 派生值：estimated 由 resolution / fps / format 三个 state 计算出来，
 *   不需要再为“预估大小”单独建一个 state。
 * - 自定义组件：Segmented 接收 options、value、onChange 三个 props，
 *   是一个可复用的“分段选择器”。
 * - 对象映射表：sizeBase / fpsMul / fmtMul 用查表代替大量 if-else。
 * - 命令式 DOM 操作：创建临时 <a> 标签触发浏览器下载。
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";

// 基准文件大小（MB）：分辨率越高，文件越大。
const sizeBase: Record<string, number> = { "720p": 18, "1080p": 48, "4K": 165 };
// 帧率系数：60fps 文件更大，24fps 略小。
const fpsMul: Record<string, number> = { "24 fps": 0.85, "30 fps": 1, "60 fps": 1.7 };
// 格式系数：MOV 通常比 MP4 大，WebM 更小。
const fmtMul: Record<string, number> = { MP4: 1, MOV: 1.35, WebM: 0.8 };

/**
 * 分段选择器。
 * props 类型直接写在参数旁边，是小型组件常见写法。
 */
function Segmented({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="seg">
      {/* 遍历 options 生成按钮；当前值与 value 相等时加 sel 高亮。 */}
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={value === option ? "sel" : ""}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function Export() {
  const navigate = useNavigate();
  // toast 用于提示；setPlayerPlaying 用于点击预览时让工作台自动播放。
  const { toast, setPlayerPlaying } = useApp();

  // 三个导出参数，各自独立管理。
  const [resolution, setResolution] = useState("1080p");
  const [fps, setFps] = useState("30 fps");
  const [format, setFormat] = useState("MP4");

  // 派生值：任意参数变化时，React 重新渲染并重新计算预估大小。
  const estimated = Math.round(sizeBase[resolution] * fpsMul[fps] * fmtMul[format]);

  return (
    <section className="page show" id="page-export">
      <div className="page-head">
        <h1 style={{ fontSize: "26px" }}>Preview &amp; Export · 预览与导出</h1>
        <p>Japan Travel Vlog 已渲染完成，检查成片并选择导出参数。</p>
      </div>
      <div className="export-grid">
        <div>
          <div className="export-screen">
            <img src="/assets/pagoda-fuji.jpg" alt="成片画面：樱花、五重塔与富士山" />
            <button
              className="big-play"
              id="export-play"
              aria-label="播放成片预览"
              onClick={() => {
                setPlayerPlaying(true);
                navigate("/workspace");
                toast("正在工作台中播放成片预览");
              }}
            >
              <svg viewBox="0 0 24 24">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            </button>
          </div>
          <div style={{ marginTop: "16px" }}>
            <div style={{ fontSize: "16px", fontWeight: 700 }}>
              Japan Travel Vlog — Final Cut
            </div>
            <div className="video-info">
              <span>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                时长 0:30
              </span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                </svg>
                1920 × 1080
              </span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                  <path d="M4 7h16M4 12h16M4 17h10" />
                </svg>
                文件大小 约 48 MB
              </span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                  <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" />
                </svg>
                由 6 个 AI Agent 协作生成
              </span>
            </div>
          </div>
        </div>
        <div className="panel">
          <h3>Export Settings · 导出设置</h3>
          <div className="sub">参数会实时影响预估文件大小</div>
          <div className="opt-group">
            <div className="field-label">Resolution · 分辨率</div>
            <Segmented options={["720p", "1080p", "4K"]} value={resolution} onChange={setResolution} />
          </div>
          <div className="opt-group">
            <div className="field-label">Frame Rate · 帧率</div>
            <Segmented options={["24 fps", "30 fps", "60 fps"]} value={fps} onChange={setFps} />
          </div>
          <div className="opt-group">
            <div className="field-label">Format · 格式</div>
            <Segmented options={["MP4", "MOV", "WebM"]} value={format} onChange={setFormat} />
          </div>
          <div className="render-box">
            <div className="task-row">
              <b style={{ fontSize: "13px" }}>Render · 渲染进度</b>
              <span className="pct">100%</span>
            </div>
            <div className="bar" style={{ marginTop: "9px" }}>
              <i style={{ width: "100%", background: "var(--success)" }} />
            </div>
            <div className="task-meta">
              <span id="est-size">
                预估大小 约 {estimated} MB · {resolution} / {fps} / {format}
              </span>
              <span style={{ color: "#4ADE80" }}>渲染已完成 ✓</span>
            </div>
          </div>
          <Button
            variant="download"
            id="btn-download"
            type="button"
            onClick={() => {
              // 浏览器没有统一的原生“下载文件”API，常见做法是动态创建 <a download> 并点击。
              // 这里只是演示：实际下载的是封面 JPG，不是视频文件。
              const anchor = document.createElement("a");
              anchor.href = "/assets/pagoda-fuji.jpg";
              anchor.download = "japan-travel-vlog-cover.jpg";
              document.body.appendChild(anchor);
              anchor.click();
              anchor.remove();
              toast("已开始下载成片封面图（演示导出）");
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
              <path d="M12 3v11M7.5 10 12 14.5 16.5 10" />
              <path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17" />
            </svg>
            Download · 下载成片
          </Button>
          <Button
            variant="ghost"
            className="btn-share"
            id="btn-share"
            type="button"
            onClick={() => toast("分享链接已生成，可发送给协作者预览")}
          >
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
              <circle cx="6" cy="12" r="2.6" />
              <circle cx="17.5" cy="5.5" r="2.6" />
              <circle cx="17.5" cy="18.5" r="2.6" />
              <path d="m8.3 10.8 6.9-4M8.3 13.2l6.9 4" />
            </svg>
            Share · 分享
          </Button>
        </div>
      </div>
    </section>
  );
}
