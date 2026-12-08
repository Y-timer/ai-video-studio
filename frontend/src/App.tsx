import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { SettingsDialog } from "@/components/layout/SettingsDialog";
import { Dashboard } from "@/pages/Dashboard";
import { Create } from "@/pages/Create";
import { Workspace } from "@/pages/Workspace";
import { Agents } from "@/pages/Agents";
import { Export } from "@/pages/Export";

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (scrollTo) {
      const timer = window.setTimeout(() => {
        document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.key, location.state]);

  return (
    <>
      <div className="app">
        <Sidebar />
        <div className="main">
          <Topbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<Create />} />
            <Route path="/workspace" element={<Workspace />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/export" element={<Export />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </div>
      </div>
      <SettingsDialog />
    </>
  );
}
