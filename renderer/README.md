# AIVideo Studio Renderer

基于 [Remotion](https://www.remotion.dev/) 4 的视频渲染器。

## 命令

```bash
pnpm install
pnpm dev        # 启动 Remotion Studio
pnpm build      # 打包渲染产物到 build/
pnpm lint       # ESLint + TypeScript 检查
```

渲染视频：

```bash
npx remotion render <composition-id> <output-path>
```

## 当前状态

`src/Composition.tsx` 目前是占位合成（`MyComp`，60 帧，1280×720，30fps），等待接入实际的视频合成逻辑。
