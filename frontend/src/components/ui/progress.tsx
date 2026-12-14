/**
 * Progress 进度条组件（对 Radix UI Progress 的封装）。
 *
 * 学习重点：
 * - `value` 表示进度百分比（0-100）。
 * - Radix 会处理好无障碍属性，我们只需要把宽度画出来。
 * - 这里同时用了 Tailwind 类名和 index.css 里的 `.bar` 样式。
 */
import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn("bar", className)}
    value={value}
    {...props}
  >
    {/* Indicator 是实际填充的色块，宽度根据 value 动态计算。 */}
    <ProgressPrimitive.Indicator
      className="block h-full rounded-full bg-[linear-gradient(135deg,#8B5CF6_0%,#6366F1_100%)]"
      style={{ width: `${value ?? 0}%` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };
