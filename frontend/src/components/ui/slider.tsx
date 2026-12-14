/**
 * Slider 滑块组件（对 Radix UI Slider 的封装）。
 *
 * 学习重点：
 * - Radix Slider 的 `value` 是数组，因为一个滑块可以有多个拖动点；
 *   当前项目只需要一个拖动点，所以调用方传 `[currentTime]`。
 * - Track 是底轨，Range 是已经走过的彩色部分，Thumb 是用户拖动的圆点。
 */
import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn("seek", className)}
    {...props}
  >
    <SliderPrimitive.Track className="seek-track">
      <SliderPrimitive.Range className="seek-range" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="seek-thumb" />
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
