/**
 * 全局状态中心（React Context）。
 *
 * 为什么需要它？
 * Dashboard、Create、Workspace、Export 等页面需要共享一些数据：
 *   - 顶部搜索框的关键词
 *   - 全局 Toast 提示
 *   - 设置弹窗开关
 *   - 工作台播放器的时间与播放状态
 *   - 项目列表（Day 5 起从后端 API 加载）
 *
 * 学习重点：
 * - createContext：创建上下文对象。
 * - useContext：在组件里读取上下文。
 * - useState：保存组件状态，状态变化会触发重新渲染。
 * - useCallback：缓存函数引用，避免每次渲染都创建新函数。
 * - useRef：保存“跨渲染仍然存在”的值，例如定时器 id。
 * - useEffect：组件挂载后加载项目列表。
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import type { Project } from "@/data";
import { listProjects } from "@/api/projects.ts";
import { toProjectView } from "@/lib/projectView.ts";

/**
 * AppContextValue 定义了 Context 里有哪些字段。
 * 其他组件调用 useApp() 时，TypeScript 会根据这个类型给出提示和检查。
 */
type AppContextValue = {
  search: string; // 顶部搜索框的当前关键词
  setSearch: (value: string) => void; // 更新搜索关键词
  toast: (message: string) => void; // 弹出一条全局提示
  settingsOpen: boolean; // 设置弹窗是否打开
  setSettingsOpen: (value: boolean) => void; // 控制设置弹窗开关
  playerTime: number; // 工作台播放器的当前时间（秒）
  setPlayerTime: Dispatch<SetStateAction<number>>; // 更新播放时间，支持函数式更新
  playerPlaying: boolean; // 播放器是否正在播放
  setPlayerPlaying: Dispatch<SetStateAction<boolean>>; // 控制播放/暂停
  projects: Project[]; // 当前项目列表（来自后端 GET /api/projects）
  projectsLoading: boolean; // 项目列表是否还在加载
  addProject: (project: Project) => void; // 新增一个项目到列表头部
};

// 初始值为 null，配合 useApp 里的判空，可以防止在 Provider 外使用。
const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  // ---------- 搜索 ----------
  const [search, setSearch] = useState("");

  // ---------- 设置弹窗 ----------
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ---------- Toast 提示 ----------
  const [toastText, setToastText] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  // useRef 保存定时器 id；它变化时不会触发重新渲染，适合存这种“幕后数据”。
  const toastTimer = useRef<number | null>(null);

  // 显示 Toast：先设置文案和可见状态，再在 2.6 秒后自动隐藏。
  // useCallback 让 toast 函数的引用保持稳定，避免依赖它的子组件无意义地重渲染。
  const toast = useCallback((message: string) => {
    setToastText(message);
    setToastVisible(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 2600);
  }, []);

  // ---------- 工作台播放器 ----------
  const [playerTime, setPlayerTime] = useState(22);
  const [playerPlaying, setPlayerPlaying] = useState(false);

  // ---------- 项目列表 ----------
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);

  // 组件挂载后向 FastAPI 请求项目列表，并把后端字段转换成页面卡片字段。
  useEffect(() => {
    let cancelled = false;

    listProjects()
      .then((data) => {
        if (!cancelled) setProjects(data.map(toProjectView));
      })
      .catch((err) => {
        toast(`加载项目失败：${err instanceof Error ? err.message : String(err)}`);
      })
      .finally(() => {
        if (!cancelled) setProjectsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [toast]);

  // 新增项目：把新对象放到数组头部，这样 Dashboard 的第一张卡片就是最新项目。
  // 这里使用函数式更新 `(current) => ...`，可以保证拿到的一定是最新状态。
  const addProject = useCallback((project: Project) => {
    setProjects((current) => [project, ...current]);
  }, []);

  // useEffect 的返回值是一个“清理函数”：
  // 组件卸载时，或者 effect 依赖变化时，React 会执行它，防止定时器泄漏。
  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  return (
    <AppContext.Provider
      value={{
        search,
        setSearch,
        toast,
        settingsOpen,
        setSettingsOpen,
        playerTime,
        setPlayerTime,
        playerPlaying,
        setPlayerPlaying,
        projects,
        projectsLoading,
        addProject,
      }}
    >
      {children}

      {/* 全局 Toast：无论当前在哪个页面，都渲染在页面底部中间。 */}
      <div className={`toast${toastVisible ? " show" : ""}`} role="status">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 12.2 2.4 2.4 4.6-5" />
        </svg>
        <span>{toastText}</span>
      </div>
    </AppContext.Provider>
  );
}

/**
 * 自定义 Hook：组件里调用 useApp() 就能拿到全局状态。
 * 如果忘记用 <AppProvider> 包裹，这里会直接抛错，方便尽早发现问题。
 */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
