/**
 * Tabs 标签页组件（对 Radix UI Tabs 的封装）。
 *
 * 学习重点：
 * - Root 管理“当前哪个标签被选中”的状态。
 * - List 是标签按钮容器，Trigger 是单个标签按钮，Content 是对应内容面板。
 * - 这些组件通常配合受控写法使用：<Tabs value={tab} onValueChange={setTab}>。
 */
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

// 标签按钮所在的横向容器。
const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List ref={ref} className={cn("ws-tabs", className)} {...props} />
));
TabsList.displayName = TabsPrimitive.List.displayName;

// 单个标签按钮，选中态由 Radix 写入 data-state="active"。
const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger ref={ref} className={cn("ws-tab", className)} {...props} />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

// 标签对应的内容面板，默认只显示当前选中的那个。
const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content ref={ref} className={cn(className)} {...props} />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
