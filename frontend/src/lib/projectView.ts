import type { ApiProject } from "@/api/projects.ts";
import type { Project } from "@/data.ts";

const styleImages: Record<string, { image: string; alt: string }> = {
  "Cinematic 电影感": {
    image: "/assets/torii.jpg",
    alt: "湖面上的朱红鸟居",
  },
  "Documentary 纪实": {
    image: "/assets/fisherman.jpg",
    alt: "晨雾中撒网的渔夫",
  },
  "Minimal 极简": {
    image: "/assets/minimal-building.jpg",
    alt: "荒漠中的极简白色建筑",
  },
  "Anime 动漫": {
    image: "/assets/anime-town.jpg",
    alt: "动漫风格的山丘与海边小镇",
  },
  "Realistic 写实": { image: "/assets/portrait-neon.jpg", alt: "霓虹光影人像" },
};

export function toProjectView(p: ApiProject): Project {
  const style = styleImages[p.style] ?? styleImages["Cinematic 电影感"];
  return {
    id: p.id,
    title: p.title,
    searchTitle: `${p.title} ${p.topic}`,
    time: "刚刚",
    status: "draft",
    statusLabel: "Draft 草稿",
    duration: `${Math.floor(p.duration / 60)}:${String(p.duration % 60).padStart(2, "0")}`,
    image: style.image,
    alt: style.alt,
  };
}
