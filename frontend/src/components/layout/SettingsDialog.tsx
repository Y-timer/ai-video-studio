/**
 * 设置弹窗。
 *
 * 学习重点：
 * - 弹窗的开关状态放在全局 Context（settingsOpen / setSettingsOpen），
 *   所以侧边栏的“设置”按钮可以打开它。
 * - 三个开关各自用 useState 管理，属于受控组件。
 * - 点击遮罩关闭：event.target 是实际点击的元素，event.currentTarget 是绑定事件的元素，
 *   两者相等说明点的是遮罩本身，而不是弹窗内部。
 */
import { useState } from "react";
import { useApp } from "@/app-context";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export function SettingsDialog() {
  // 从全局状态里取弹窗开关和 Toast 方法。
  const { settingsOpen, setSettingsOpen, toast } = useApp();

  // 三个本地开关状态，只在弹窗组件内部使用。
  const [autoSave, setAutoSave] = useState(true);
  const [notifyAgents, setNotifyAgents] = useState(true);
  const [confirmBeforeGenerate, setConfirmBeforeGenerate] = useState(false);

  return (
    // 遮罩层：settingsOpen 为 true 时追加 open 类，CSS 会把 display 从 none 改成 grid。
    <div
      className={`modal-back${settingsOpen ? " open" : ""}`}
      id="settings-modal"
      role="dialog"
      aria-modal="true"
      aria-label="设置"
      onClick={(event) => {
        // 只有点击遮罩本身才关闭；点击弹窗内部时事件目标不是遮罩，不会关闭。
        if (event.target === event.currentTarget) setSettingsOpen(false);
      }}
    >
      <div className="modal">
        <h3>Settings · 设置</h3>
        <div className="sub">偏好仅在当前页面会话内生效</div>

        {/* 每个 switch-row 都是一个受控开关：checked 决定外观，onCheckedChange 负责更新。 */}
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
          <Button
            variant="ghost"
            id="settings-close"
            onClick={() => setSettingsOpen(false)}
          >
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
