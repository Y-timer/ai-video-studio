/**
 * 项目详情占位页。
 *
 * URL 形如 /projects/1797150278346，其中 1797150278346 是动态路由参数。
 *
 * 学习重点：
 * - useParams：读取路由里的 :id 参数，得到字符串形式的 id。
 * - Array.find：在项目列表里找到对应项目；找不到时返回 undefined。
 * - 条件渲染：有项目时展示详情，没有项目时展示兜底文案。
 */
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";

export function ProjectDetail() {
  // 路由参数永远是字符串，所以下面比较时用 String(item.id) 转一下。
  const { id } = useParams();
  const navigate = useNavigate();
  // 从全局 Context 读取项目列表（包含用户新建的项目）。
  const { projects } = useApp();
  const project = projects.find((item) => String(item.id) === id);

  return (
    // className="page show" 是项目统一的页面显示约定：
    // .page 默认 display:none，.show 才显示，避免所有页面同时出现。
    <section className="page show" id="page-project-detail">
      <div className="page-head">
        <h1 style={{ fontSize: "26px" }}>
          {/* 三元表达式：project 存在就显示标题，否则显示“项目不存在”。 */}
          {project ? project.title : "项目不存在"}
        </h1>
        <p>
          {project
            ? `项目 ID：${project.id} · ${project.statusLabel}`
            : "没有找到这个项目，请返回首页重新选择。"}
        </p>
      </div>

      <div className="panel" style={{ maxWidth: "680px" }}>
        <h3>Project Detail 项目详情</h3>
        <div className="sub">详情页占位，后续接入剧本、分镜与素材数据</div>

        {/* 只有找到项目时才渲染这一组详情字段。 */}
        {project ? (
          <>
            <div className="kv">
              <span>时长</span>
              <b>{project.duration}</b>
            </div>
            <div className="kv">
              <span>状态</span>
              <b>{project.statusLabel}</b>
            </div>
            <div className="kv" style={{ borderBottom: 0 }}>
              <span>创建时间</span>
              <b>{project.time}</b>
            </div>
          </>
        ) : null}

        <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
          <Button onClick={() => navigate("/")}>返回首页</Button>
          {/* 只有项目存在时才显示“打开工作台”按钮。 */}
          {project && (
            <Button variant="ghost" onClick={() => navigate("/workspace")}>
              打开工作台
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
