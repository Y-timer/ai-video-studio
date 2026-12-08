# AIVideo Studio · React 版

将 Figma 导出的单文件原型 `aivideo-studio.html` 1:1 还原为 **React + TypeScript + shadcn/ui + Tailwind CSS** 的可维护前端工程。

![Dashboard](screenshots/dashboard.png)

> 更多页面截图见 `screenshots/` 目录（Dashboard / Create / Workspace / Agents / Export 及移动端）。

## 技术栈

- **React 19** + **TypeScript** + **Vite 7**
- **shadcn/ui**（基于 Radix UI 的 Button / Switch / Tabs / Slider / Dialog / Progress 组件）与 **Tailwind CSS 3**
- **React Router 7**：Dashboard / Create / Workspace / Agents / Export 五个页面
- 全部视觉尺寸、颜色、字体、间距、响应式断点与原 Figma 导出保持一致

## 本地运行

```bash
pnpm install
pnpm dev
```

打开 http://localhost:5173 即可预览。

生产构建：

```bash
pnpm build
pnpm preview
```

## 页面与交互

| 页面 | 路由 | 已还原的交互 |
| --- | --- | --- |
| Dashboard | `/` | Hero、统计卡片、项目卡片悬停播放、模板卡片、项目搜索过滤、无结果提示 |
| Create | `/create` | Prompt 字数统计、AI 优化描述、时长 / 比例 / 风格选择、参考图上传、AI Suggestions 一键应用、生成项目跳转 |
| Workspace | `/workspace` | Script / Storyboard / Assets / Voiceover / Settings 标签页、场景切换、播放器播放/暂停、进度拖拽、时间轴胶片、波形高亮 |
| Agents | `/agents` | 六个 Agent 工作流、当前任务进度自动增长、执行日志、流水线概览 |
| Export | `/export` | 分辨率 / 帧率 / 格式切换、预估文件大小实时计算、下载成片封面、分享提示 |
| 全局 | — | 侧边栏导航、顶部搜索、通知气泡、设置弹窗（Switch 开关）、Toast 提示 |

## 目录结构

```
src/
├── app-context.tsx        # 全局状态：搜索、Toast、设置弹窗、播放器状态
├── components/
│   ├── layout/            # Sidebar / Topbar / SettingsDialog
│   └── ui/                # shadcn/ui 风格基础组件
├── pages/                 # 五个页面
├── data.ts                # 项目、模板、场景数据
├── index.css              # 设计令牌 + 原样还原的布局样式
└── main.tsx
public/
├── assets/                # 从原 HTML 提取的 12 张唯一图片素材
└── fonts/                 # 本地 Inter 字体，离线也能保持排版一致
```

## 说明

- 原始设计文件 `aivideo-studio.html` 保留在 `frontend/` 根目录，方便继续对照。
- 图片素材均从原 HTML 内嵌 base64 中无损提取。
- 响应式断点（1180px / 760px）与原版一致，包含移动端图标化侧边栏。
