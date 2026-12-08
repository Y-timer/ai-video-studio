# AIVideo Studio

AI 视频创作平台。前端提供从创意、分镜、Agent 工作流到导出的完整界面；Remotion 负责视频渲染；FastAPI 提供后端 API（当前仍在搭建中）。

## 技术栈

- 前端：React 19、TypeScript、Vite 7、Tailwind CSS 3、shadcn/ui 风格组件
- 渲染器：Remotion 4
- 后端：Python 3.12、FastAPI（依赖已就绪，应用代码待实现）

## 项目结构

```text
ai-video-studio/
├── frontend/   React 前端应用（Dashboard / Create / Workspace / Agents / Export）
├── backend/    FastAPI 后端服务
├── renderer/   Remotion 视频渲染引擎
├── docs/       项目文档
└── storage/    生成素材（images / audio / videos）
```

## 快速开始

### 前端

```bash
cd frontend
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # 生产构建，输出 frontend/dist
```

### 渲染器

```bash
cd renderer
pnpm install
pnpm dev        # 启动 Remotion Studio
pnpm build      # 打包渲染产物到 renderer/build
pnpm lint
```

### 后端

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## 当前状态

- frontend：可运行，TypeScript 检查与生产构建通过
- renderer：Remotion 模板可构建，业务合成组件待实现
- backend：仅有依赖清单，API 与服务入口待实现
