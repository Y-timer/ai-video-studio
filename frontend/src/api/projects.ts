import { request } from "./client.ts";

export type ApiProject = {
  id: string;
  title: string;
  topic: string;
  style: string;
  duration: number;
  status: string;
  created_at: string;
};

export type ApiScene = {
  id: string;
  project_id: string;
  scene_index: number;
  narration: string;
  visual_description: string;
  duration: number;
  status: string;
};

export const listProjects = () => request<ApiProject[]>("/api/projects");

export const createProject = (payload: {
  title: string;
  topic: string;
  style: string;
  duration: number;
}) =>
  request<ApiProject>("/api/projects", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getProject = (id: string) =>
  request<ApiProject>(`/api/projects/${id}`);

export const deleteProject = (id: string) =>
  request<void>(`/api/projects/${id}`, { method: "DELETE" });

export const generateScript = (id: string) =>
  request<ApiScene[]>(`/api/projects/${id}/script/generate`, {
    method: "POST",
  });

export const listScenes = (id: string) =>
  request<ApiScene[]>(`/api/projects/${id}/scenes`);
