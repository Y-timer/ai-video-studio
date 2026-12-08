import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { filmstripClips, scenes } from "@/data";

const DURATION = 30;

function fmt(value: number) {
  const seconds = Math.max(0, Math.min(DURATION, Math.floor(value)));
  return "0:" + (seconds < 10 ? "0" : "") + seconds;
}

function fmtSceneTime(value: number) {
  const seconds = Math.max(0, Math.min(DURATION, Math.floor(value)));
  return "00:" + (seconds < 10 ? "0" : "") + seconds;
}

function sceneAt(time: number) {
  for (let index = scenes.length - 1; index >= 0; index -= 1) {
    if (time >= scenes[index].start) return index;
  }
  return 0;
}

export function Workspace() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const {
    playerTime: currentTime,
    setPlayerTime: setCurrentTime,
    playerPlaying: playing,
    setPlayerPlaying: setPlaying,
  } = useApp();
  const [tab, setTab] = useState(searchParams.get("tab") ?? "script");
  const [leftSelected, setLeftSelected] = useState(0);
  const initialTime = useRef(currentTime);

  const activeScene = sceneAt(currentTime);
  const scene = scenes[activeScene];

  useEffect(() => {
    const nextTab =
      searchParams.get("tab") ??
      (location.state as { tab?: string } | null)?.tab;
    if (nextTab) setTab(nextTab);
  }, [location.key, location.state, searchParams]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setCurrentTime((value) => Math.min(DURATION, value + 0.25));
    }, 250);
    return () => window.clearInterval(timer);
  }, [playing, setCurrentTime]);

  useEffect(() => {
    if (currentTime >= DURATION && playing) setPlaying(false);
  }, [currentTime, playing, setPlaying]);

  useEffect(() => {
    if (playing || currentTime !== initialTime.current) {
      setLeftSelected(sceneAt(currentTime));
    }
  }, [currentTime, playing]);

  const waveBars = useMemo(
    () =>
      Array.from({ length: 64 }, (_, index) => {
        const height =
          22 +
          Math.round(
            58 *
              Math.abs(
                Math.sin(index * 1.7) * 0.6 + Math.sin(index * 0.53) * 0.4,
              ),
          );
        return height;
      }),
    [],
  );

  const jumpToScene = (index: number) => {
    setCurrentTime(scenes[index].start + 0.01);
    setLeftSelected(index);
  };

  const sceneList = (
    <div className="scene-list" id="pane-scenes">
      {scenes.map((item, index) => (
        <button
          key={item.name}
          className={`scene${leftSelected === index ? " sel" : ""}`}
          data-scene={index}
          onClick={() => jumpToScene(index)}
        >
          <img src={item.thumb} alt={item.alt} />
          <span>
            <b>{item.name}</b>
            <span className="time">
              {fmtSceneTime(item.start)} – {fmtSceneTime(scenes[index + 1]?.start ?? DURATION)}
            </span>
            <p>{item.narration.replace(/^旁白：/, "")}</p>
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <section className="page show" id="page-workspace">
      <div className="ws-head">
        <button className="back" onClick={() => navigate("/")} aria-label="返回首页">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 12H4m6 6-6-6 6-6" />
          </svg>
        </button>
        <h1>Japan Travel Vlog</h1>
        <span className="saved">
          <i />
          Saved 2m ago · 已保存
        </span>
        <span className="spacer" />
        <Button variant="ghost" onClick={() => navigate("/export")}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <path d="M10 8.5v7l6-3.5-6-3.5Z" />
            <circle cx="12" cy="12" r="9" />
          </svg>
          Preview 预览
        </Button>
        <Button variant="default" onClick={() => navigate("/export")}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
            <path d="M12 3v11M7.5 10 12 14.5 16.5 10" />
            <path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17" />
          </svg>
          Export 导出
        </Button>
      </div>
      <div className="ws-grid">
        <div className="ws-left">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList role="tablist" aria-label="工作台面板">
              <TabsTrigger value="script" role="tab">
                Script 剧本
              </TabsTrigger>
              <TabsTrigger value="storyboard" role="tab">
                Storyboard
              </TabsTrigger>
              <TabsTrigger value="assets" role="tab">
                Assets 素材
              </TabsTrigger>
              <TabsTrigger value="voiceover" role="tab">
                Voiceover
              </TabsTrigger>
              <TabsTrigger value="settings" role="tab">
                Settings
              </TabsTrigger>
            </TabsList>
            <TabsContent value="script">{sceneList}</TabsContent>
            <TabsContent value="storyboard">{sceneList}</TabsContent>
            <TabsContent value="assets">
              <div className="ws-tabpane show" id="pane-assets">
                <h4>本项目素材 · 12 个文件</h4>
                <div className="asset-grid">
                  <img src="/assets/torii.jpg" alt="鸟居素材" />
                  <img src="/assets/pagoda-fuji.jpg" alt="五重塔素材" />
                  <img src="/assets/tokyo-street.jpg" alt="东京街头素材" />
                  <img src="/assets/cherry-blossom.jpg" alt="樱花素材" />
                  <img src="/assets/mount-fuji.jpg" alt="富士山素材" />
                  <img src="/assets/city-dusk.jpg" alt="城市黄昏素材" />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="voiceover">
              <div className="ws-tabpane show" id="pane-voiceover">
                <h4>旁白设置</h4>
                <div className="kv">
                  <span>音色</span>
                  <b>温润男声 · 中文</b>
                </div>
                <div className="kv">
                  <span>语速</span>
                  <b>1.0x</b>
                </div>
                <div className="kv">
                  <span>背景音乐</span>
                  <b>Lo-fi Japan · -18dB</b>
                </div>
                <div className="kv">
                  <span>字幕</span>
                  <b>中英双语 · 已生成</b>
                </div>
                <p style={{ marginTop: "12px" }}>
                  当前镜头旁白会随左侧场景切换同步显示在预览下方的时间轴音轨上。
                </p>
              </div>
            </TabsContent>
            <TabsContent value="settings">
              <div className="ws-tabpane show" id="pane-settings">
                <h4>项目设置</h4>
                <div className="kv">
                  <span>分辨率</span>
                  <b>1920 × 1080</b>
                </div>
                <div className="kv">
                  <span>帧率</span>
                  <b>30 fps</b>
                </div>
                <div className="kv">
                  <span>画面比例</span>
                  <b>16:9</b>
                </div>
                <div className="kv">
                  <span>生成模型</span>
                  <b>AIVideo Gen-3</b>
                </div>
                <div className="kv">
                  <span>自动保存</span>
                  <b>开启</b>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        <div>
          <div className="player">
            <div className={`screen${playing ? " playing" : ""}`} id="ws-screen">
              <img id="ws-screen-img" src={scene.img} alt="预览画面：樱花环绕的五重塔与远处的富士山" />
              <span className="stamp" id="ws-scene-name">
                {scene.name}
              </span>
              <button
                className="big-play"
                id="ws-play"
                aria-label="播放 / 暂停预览"
                onClick={() => setPlaying(!playing)}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </button>
            </div>
            <div className="transport">
              <button
                id="ws-play-sm"
                aria-label="播放 / 暂停"
                onClick={() => setPlaying(!playing)}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                    <path d="M9 5v14M15 5v14" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                )}
              </button>
              <span className="t-time">
                <span id="ws-cur">{fmt(currentTime)}</span> / 0:30
              </span>
              <Slider
                id="ws-seek"
                aria-label="播放进度"
                min={0}
                max={DURATION}
                step={0.1}
                value={[Math.min(DURATION, currentTime)]}
                onValueChange={(value) => setCurrentTime(value[0])}
              />
              <button aria-label="音量">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                  <path d="M4 10v4h3.5L12 18.5v-13L7.5 10H4Z" />
                  <path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10" />
                </svg>
              </button>
              <button aria-label="全屏">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                  <path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15" />
                </svg>
              </button>
            </div>
            <div className="timeline">
              <div className="tl-head">
                <span>Timeline · 时间轴</span>
                <span id="ws-narration">{scene.narration}</span>
              </div>
              <div className="filmstrip" id="filmstrip">
                {filmstripClips.map((clip, index) => (
                  <button
                    key={index}
                    className={`clip${activeScene === clip.scene ? " sel" : ""}`}
                    data-scene={clip.scene}
                    onClick={() => jumpToScene(clip.scene)}
                  >
                    <img src={clip.image} alt={`镜头 ${index + 1}`} />
                  </button>
                ))}
                <span
                  className="playhead"
                  id="playhead"
                  style={{ left: `${(currentTime / DURATION) * 100}%` }}
                />
              </div>
              <div className="wave" id="wave" aria-hidden="true">
                {waveBars.map((height, index) => (
                  <i
                    key={index}
                    style={{ height: `${height}%` }}
                    className={(index / 64) * DURATION <= currentTime ? "hot" : ""}
                  />
                ))}
              </div>
              <div className="wave-label">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                  <path d="M4 10v4h3.5L12 18.5v-13L7.5 10H4Z" />
                </svg>
                A1 · Narration 旁白音轨 + BGM — Lo-fi Japan
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
