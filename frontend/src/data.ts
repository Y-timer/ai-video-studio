/**
 * 模拟数据（mock data）与类型定义。
 *
 * 这一层只负责“数据长什么样”，不包含任何 React 代码。
 * 后续接入后端时，可以把这里替换成 fetch/axios 请求返回的数据，
 * 页面组件基本不需要改，只要保持数据结构一致即可。
 */

/**
 * Project 描述首页项目卡片需要的最小字段。
 *
 * `status` 使用字符串联合类型，限定只能取 "draft" | "done" | "proc"，
 * 这样写错状态值时 TypeScript 会在编译阶段报错，而不是等到运行时才发现。
 */
export type Project = {
  id: string; // 项目唯一 id（后端返回 UUID），详情页路由 /projects/:id 会用到
  title: string; // 卡片上显示的项目名
  searchTitle: string; // 用于搜索匹配的完整标题（可以包含更多关键词）
  time: string; // 相对时间文案，例如“2 小时前”
  status: "draft" | "done" | "proc"; // 状态：草稿 / 已完成 / 生成中
  statusLabel: string; // 状态展示文案，例如“Draft 草稿”
  duration: string; // 视频时长，例如 "0:45"
  image: string; // 封面图片路径
  alt: string; // 图片替代文字，供屏幕阅读器使用
};

// 首页“最近项目”列表的初始 mock 数据，共 4 条。
export const projects: Project[] = [
  {
    id: "1",
    title: "高原之境",
    searchTitle: "高原之境 — 无人机风光短片",
    time: "2 小时前",
    status: "draft",
    statusLabel: "Draft 草稿",
    duration: "0:45",
    image: "/assets/project-desert.jpg",
    alt: "金色夕阳下的荒漠山峰",
  },
  {
    id: "2",
    title: "Product Launch Video",
    searchTitle: "Product Launch Video — 产品发布视频",
    time: "1 天前",
    status: "done",
    statusLabel: "Completed 已完成",
    duration: "1:20",
    image: "/assets/tokyo-street.jpg",
    alt: "雨夜霓虹闪烁的东京街头",
  },
  {
    id: "3",
    title: "Cinematic Portrait",
    searchTitle: "Cinematic Portrait — 电影感人像",
    time: "2 天前",
    status: "proc",
    statusLabel: "Processing 生成中",
    duration: "0:30",
    image: "/assets/portrait-neon.jpg",
    alt: "霓虹光影下的电影感人像",
  },
  {
    id: "4",
    title: "Japan Travel Vlog",
    searchTitle: "Japan Travel Vlog — 日本旅行 Vlog",
    time: "3 天前",
    status: "draft",
    statusLabel: "Draft 草稿",
    duration: "0:30",
    image: "/assets/mount-fuji.jpg",
    alt: "晨雾中湖面之上的富士山",
  },
];

// 首页“常用模板”区块的数据，点击任意模板都会进入新建项目页。
export const templates = [
  {
    tag: "Travel Vlog",
    title: "旅行 Vlog",
    subtitle: "航拍转场 · 旁白 · 30–90s",
    image: "/assets/cherry-blossom.jpg",
    alt: "樱花盛开的日本街道",
  },
  {
    tag: "Product",
    title: "产品发布",
    subtitle: "快剪节奏 · 字幕 · 15–60s",
    image: "/assets/city-dusk.jpg",
    alt: "黄昏紫色天空下的城市天际线",
  },
  {
    tag: "Anime",
    title: "动漫短片",
    subtitle: "吉卜力风 · 手绘质感",
    image: "/assets/anime-town.jpg",
    alt: "动漫风格的海边小镇黄昏",
  },
  {
    tag: "Documentary",
    title: "人文纪录",
    subtitle: "纪实镜头 · 自然光",
    image: "/assets/fisherman.jpg",
    alt: "晨雾河流上撒网的渔夫",
  },
];

/**
 * 工作台时间轴中一个场景（镜头）的数据。
 * `start` 表示该场景在 30 秒时间轴上的起始秒数，后面的场景依次接续。
 */
export type Scene = {
  img: string; // 播放器主画面图片
  name: string; // 场景名称，例如 "Scene 1 · Tokyo Streets"
  start: number; // 在时间轴上的起始秒数
  narration: string; // 旁白文案
  thumb: string; // 左侧列表使用的缩略图
  alt: string; // 缩略图替代文字
};

// 工作台左侧“剧本 / 分镜”列表使用的 4 个场景。
export const scenes: Scene[] = [
  {
    img: "/assets/tokyo-street.jpg",
    name: "Scene 1 · Tokyo Streets",
    start: 0,
    narration:
      "旁白：Experience the vibrant energy of Tokyo, where tradition meets innovation.",
    thumb: "/assets/tokyo-street.jpg",
    alt: "东京霓虹街道缩略图",
  },
  {
    img: "/assets/mount-fuji.jpg",
    name: "Scene 2 · Mount Fuji",
    start: 8,
    narration:
      "旁白：Discover the breathtaking beauty of Japan's iconic mountain.",
    thumb: "/assets/mount-fuji.jpg",
    alt: "富士山与湖面缩略图",
  },
  {
    img: "/assets/cherry-blossom.jpg",
    name: "Scene 3 · Cherry Blossoms",
    start: 15,
    narration: "旁白：Feel the magic of spring under the cherry blossoms.",
    thumb: "/assets/cherry-blossom.jpg",
    alt: "樱花街道缩略图",
  },
  {
    img: "/assets/pagoda-fuji.jpg",
    name: "Scene 4 · Pagoda at Dusk",
    start: 22,
    narration:
      "旁白：As the sun sets, the old pagoda watches over the quiet town below.",
    thumb: "/assets/pagoda-fuji.jpg",
    alt: "五重塔与富士山缩略图",
  },
];

// 时间轴底部胶片条：同一场景可以重复出现，`scene` 字段关联上面 scenes 数组的下标。
export const filmstripClips = [
  { scene: 0, image: "/assets/tokyo-street.jpg" },
  { scene: 1, image: "/assets/mount-fuji.jpg" },
  { scene: 2, image: "/assets/cherry-blossom.jpg" },
  { scene: 3, image: "/assets/pagoda-fuji.jpg" },
  { scene: 0, image: "/assets/torii.jpg" },
  { scene: 1, image: "/assets/city-dusk.jpg" },
];
