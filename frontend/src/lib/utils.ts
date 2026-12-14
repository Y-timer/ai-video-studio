/**
 * Tailwind CSS 类名合并工具。
 *
 * 两个库的分工：
 * - clsx：根据条件拼接 className，例如 clsx("btn", isActive && "active")。
 * - twMerge：合并互相冲突的 Tailwind 类，后面写的覆盖前面写的，
 *   例如 twMerge("p-2", "p-4") 会得到 "p-4"。
 *
 * cn 把两者组合起来，是 shadcn/ui 组件里非常常见的工具函数。
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// `...inputs` 使用剩余参数，允许 cn("a", condition && "b", "c") 这样任意数量地传参。
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
