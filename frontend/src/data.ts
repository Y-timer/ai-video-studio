export type Project = {
  id: number;
  title: string;
  searchTitle: string;
  time: string;
  status: "draft" | "done" | "proc";
  statusLabel: string;
  duration: string;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    id: 1,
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
    id: 2,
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
    id: 3,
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
    id: 4,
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

export type Scene = {
  img: string;
  name: string;
  start: number;
  narration: string;
  thumb: string;
  alt: string;
};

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

export const filmstripClips = [
  { scene: 0, image: "/assets/tokyo-street.jpg" },
  { scene: 1, image: "/assets/mount-fuji.jpg" },
  { scene: 2, image: "/assets/cherry-blossom.jpg" },
  { scene: 3, image: "/assets/pagoda-fuji.jpg" },
  { scene: 0, image: "/assets/torii.jpg" },
  { scene: 1, image: "/assets/city-dusk.jpg" },
];
