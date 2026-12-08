import { useState } from "react";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export function SettingsDialog() {
  const { settingsOpen, setSettingsOpen, toast } = useApp();
  const [autoSave, setAutoSave] = useState(true);
  const [notifyAgents, setNotifyAgents] = useState(true);
  const [confirmBeforeGenerate, setConfirmBeforeGenerate] = useState(false);

  return (
    <div
      className={`modal-back${settingsOpen ? " open" : ""}`}
      id="settings-modal"
      role="dialog"
      aria-modal="true"
      aria-label="设置"
      onClick={(event) => {
        if (event.target === event.currentTarget) setSettingsOpen(false);
      }}
    >
      <div className="modal">
        <h3>Settings · 设置</h3>
        <div className="sub">偏好仅在当前页面会话内生效</div>
        <div className="switch-row">
          <div>
            自动保存项目
            <small>编辑时自动保存草稿</small>
          </div>
          <Switch
            checked={autoSave}
            onCheckedChange={setAutoSave}
            aria-label="自动保存开关"
          />
        </div>
        <div className="switch-row">
          <div>
            Agent 完成通知
            <small>工作流环节完成时提醒</small>
          </div>
          <Switch
            checked={notifyAgents}
            onCheckedChange={setNotifyAgents}
            aria-label="通知开关"
          />
        </div>
        <div className="switch-row">
          <div>
            生成前二次确认
            <small>消耗额度前先确认参数</small>
          </div>
          <Switch
            checked={confirmBeforeGenerate}
            onCheckedChange={setConfirmBeforeGenerate}
            aria-label="二次确认开关"
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginTop: "18px",
          }}
        >
          <Button variant="ghost" id="settings-close" onClick={() => setSettingsOpen(false)}>
            关闭
          </Button>
          <Button
            id="settings-done"
            onClick={() => {
              setSettingsOpen(false);
              toast("设置已保存");
            }}
          >
            完成
          </Button>
        </div>
      </div>
    </div>
  );
}
