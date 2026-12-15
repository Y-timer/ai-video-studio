/**
 * 项目详情页。
 *
 * URL 形如 /projects/<uuid>，其中 uuid 是动态路由参数。
 *
 * 学习重点：
 * - useParams：读取路由里的 :id 参数。
 * - useEffect：进入页面后请求项目详情和已保存的剧本。
 * - useState：保存项目、场景列表、加载状态。
 * - 点击「生成剧本」调用 DeepSeek 后端接口，再把返回的 scenes 渲染出来。
 */
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";
import {
  generateScript,
  getProject,
  listScenes,
  type ApiProject,
  type ApiScene,
} from "@/api/projects.ts";
import { toProjectView } from "@/lib/projectView.ts";

export function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useApp();

  const [project, setProject] = useState<ApiProject | null>(null);
  const [scenes, setScenes] = useState<ApiScene[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  // 进入页面 / id 变化时，加载项目详情和已经保存的剧本。
  useEffect(() => {
    if (!id) return;

    setLoading(true);
    getProject(id)
      .then((data) => {
        setProject(data);
      })
      .catch(() => {
        setProject(null);
      })
      .finally(() => setLoading(false));

    listScenes(id).then(setScenes).catch(() => setScenes([]));
  }, [id]);

  const handleGenerateScript = async () => {
    if (!id) return;
    setGenerating(true);
    try {
      const result = await generateScript(id);
      setScenes(result);
      toast("剧本已经生成");
    } catch (err) {
      toast(`生成失败：${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <section className="page show" id="page-project-detail">
        <div className="page-head">
          <h1 style={{ fontSize: "26px" }}>加载中…</h1>
        </div>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="page show" id="page-project-detail">
        <div className="page-head">
          <h1 style={{ fontSize: "26px" }}>项目不存在</h1>
          <p>没有找到这个项目，请返回首页重新选择。</p>
        </div>
        <Button onClick={() => navigate("/")}>返回首页</Button>
      </section>
    );
  }

  const view = toProjectView(project);

  return (
    <section className="page show" id="page-project-detail">
      <div className="page-head">
        <h1 style={{ fontSize: "26px" }}>{view.title}</h1>
        <p>
          项目 ID：{project.id} · {view.statusLabel}
        </p>
      </div>

      <div className="panel" style={{ maxWidth: "680px" }}>
        <h3>Project Detail 项目详情</h3>
        <div className="sub">{project.topic}</div>

        <div className="kv">
          <span>风格</span>
          <b>{project.style}</b>
        </div>
        <div className="kv">
          <span>时长</span>
          <b>{view.duration}</b>
        </div>
        <div className="kv">
          <span>状态</span>
          <b>{view.statusLabel}</b>
        </div>
        <div className="kv" style={{ borderBottom: 0 }}>
          <span>创建时间</span>
          <b>{view.time}</b>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
          <Button onClick={() => navigate("/")}>返回首页</Button>
          <Button variant="ghost" onClick={() => navigate("/workspace")}>
            打开工作台
          </Button>
          <Button onClick={handleGenerateScript} disabled={generating}>
            {generating ? "生成中…" : "生成 AI 剧本"}
          </Button>
        </div>
      </div>

      {scenes.length === 0 ? (
        <div className="panel" style={{ marginTop: "16px" }}>
          <div className="sub">还没有剧本，点击「生成 AI 剧本」。</div>
        </div>
      ) : (
        scenes.map((scene) => (
          <div className="panel" key={scene.id} style={{ marginTop: "16px" }}>
            <h4>
              Scene {scene.scene_index} · {scene.duration}s
            </h4>
            <p>{scene.narration}</p>
            <small>{scene.visual_description}</small>
          </div>
        ))
      )}
    </section>
  );
}
