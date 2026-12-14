/**
 * PostCSS 配置。
 *
 * Vite 会把 CSS 交给 PostCSS 处理：
 * - tailwindcss：把 @tailwind 指令展开成实际的工具类样式。
 * - autoprefixer：根据浏览器兼容性自动补全 -webkit- 等前缀。
 */
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
