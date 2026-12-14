/**
 * Tailwind CSS 配置。
 *
 * 学习重点：
 * - content：告诉 Tailwind 去哪些文件里扫描 className，
 *   没被扫描到的类不会被打包进最终 CSS。
 * - theme.extend：在默认主题上扩展自定义颜色、字体、动画。
 * - darkMode: ["class"]：用 class="dark" 控制暗色模式。
 */
import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  // 扫描入口 HTML 和 src 下所有 ts/tsx 文件，生成实际用到的工具类。
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#09090B",
        sidebar: "#101014",
        panel: "#15151A",
        card: "#1C1C23",
        card2: "#21212B",
        border: "#292932",
        "border-soft": "#22222B",
        text: "#F5F5F7",
        text2: "#A1A1AA",
        muted: "#71717A",
        accent: "#8B5CF6",
        accent2: "#6366F1",
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#F43F5E",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "SF Pro Display",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      borderRadius: {
        lg: "12px",
      },
      keyframes: {
        fadein: {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "none" },
        },
        pulseRing: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(139,92,246,.5)" },
          "55%": { boxShadow: "0 0 0 6px rgba(139,92,246,0)" },
        },
      },
      animation: {
        fadein: "fadein .25s ease",
        "pulse-ring": "pulseRing 1.4s infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
