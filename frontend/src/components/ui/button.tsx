/**
 * 通用按钮组件（shadcn/ui 风格）。
 *
 * 学习重点：
 * - cva：用一份配置生成不同 variant（样式变体）的 className。
 * - VariantProps：从 cva 配置自动推导出 `variant`、`size` 的 TypeScript 类型。
 * - forwardRef：把外部传入的 ref 转发给真实 <button>，方便父组件聚焦或测量。
 * - Slot：`asChild` 为 true 时不额外包一层 <button>，而是把按钮样式合并到子元素上。
 * - cn：合并 className，并处理 Tailwind 类之间的冲突。
 */
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// 这里定义按钮的基础类名，以及 variant/size 两组可选值。
// 具体颜色和尺寸大多写在 index.css 的 .btn-* 类里。
const buttonVariants = cva(
  "inline-flex items-center whitespace-nowrap font-sans focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "btn-primary",
        ghost: "btn-ghost",
        white: "btn-white",
        generate: "btn-generate",
        download: "btn-download",
        icon: "icon-btn",
        new: "btn-new",
        chip: "chip-btn",
        plain: "",
      },
      size: {
        default: "",
        sm: "",
        lg: "",
        icon: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

// 在原生 <button> 的全部属性（onClick、type、disabled 等）基础上，
// 追加 cva 推导出的 variant/size，以及 asChild 开关。
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

// forwardRef 的第一个泛型是 ref 指向的元素类型，第二个是 props 类型。
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    // asChild 为 true 时使用 Slot，否则渲染普通 button 标签。
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
// displayName 主要方便 React DevTools 显示组件名。
Button.displayName = "Button";

export { Button, buttonVariants };
