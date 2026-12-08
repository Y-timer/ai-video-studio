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

type AppContextValue = {
  search: string;
  setSearch: (value: string) => void;
  toast: (message: string) => void;
  settingsOpen: boolean;
  setSettingsOpen: (value: boolean) => void;
  playerTime: number;
  setPlayerTime: Dispatch<SetStateAction<number>>;
  playerPlaying: boolean;
  setPlayerPlaying: Dispatch<SetStateAction<boolean>>;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toastText, setToastText] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [playerTime, setPlayerTime] = useState(22);
  const [playerPlaying, setPlayerPlaying] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const toast = useCallback((message: string) => {
    setToastText(message);
    setToastVisible(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 2600);
  }, []);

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
      }}
    >
      {children}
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

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
