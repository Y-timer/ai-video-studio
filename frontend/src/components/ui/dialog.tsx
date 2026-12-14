/**
 * Dialog 对话框基础组件（对 Radix UI 的二次封装）。
 *
 * 学习重点：
 * - Radix UI 负责无障碍（焦点管理、ESC 关闭、ARIA 属性）等复杂行为，
 *   我们只负责传入样式和结构。
 * - DialogPortal 把弹窗渲染到 body 末尾，避免被父元素的 overflow/z-index 限制。
 * - forwardRef + displayName 是封装第三方 UI 组件时的常见模板。
 */
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

// 直接把 Radix 的 Root / Trigger / Portal / Close 导出，
// 它们负责“开关状态”和“挂载位置”，本身不产生具体 DOM。
const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

// 遮罩层：打开弹窗时覆盖整个页面，点击它通常可以关闭弹窗（由 Radix 处理）。
const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn("modal-back open", className)}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

// 弹窗内容：通过 Portal 挂到 body，再渲染到遮罩层中间。
const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <div className="modal-back open">
      <DialogPrimitive.Content
        ref={ref}
        className={cn("modal", className)}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </div>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

// 标题与描述主要给屏幕阅读器提供语义，Radix 会自动关联 aria-labelledby/aria-describedby。
const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={cn(className)} {...props} />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn(className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
};
