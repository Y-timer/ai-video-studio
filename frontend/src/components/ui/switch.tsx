/**
 * Switch 开关组件（对 Radix UI Switch 的封装）。
 *
 * 学习重点：
 * - `checked` 和 `onCheckedChange` 组合成受控组件：
 *   开关状态由父组件的 state 决定，而不是组件自己保存。
 * - 具体的外观通过 index.css 里的 `.switch` 和 `.switch[data-state="checked"]` 控制。
 */
import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root
    className={cn("switch", className)}
    {...props}
    ref={ref}
  />
));
Switch.displayName = SwitchPrimitive.Root.displayName;

export { Switch };
