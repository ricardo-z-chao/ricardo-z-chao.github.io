import { defineConfig } from "vitepress";
import mermaidPlugin from "../plugins/markdown-it-mermaid";
import markdownItMathjax3 from "markdown-it-mathjax3";
import markdownItFootnote from "markdown-it-footnote";
import navConfig from "./nav-config";
import { githubURL } from "./const";
import path from "node:path";

export default defineConfig({
  title: "我的主页",
  srcDir: "src",
  // 默认跟随系统 prefers-color-scheme，自动为 <html> 添加/移除 .dark，
  // 同时切换 VitePress 与 shadcn 配色；导航栏仍允许手动覆盖。
  appearance: true,
  cleanUrls: true,
  lastUpdated: true,
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "../"),
        "@components": path.resolve(__dirname, "../components"),
        "@vitepress": path.resolve(__dirname),
        "@lib": path.resolve(__dirname, "../lib"),
      },
    },
  },
  markdown: {
    image: {
      lazyLoading: true,
    },
    config: (md) => {
      md.use(mermaidPlugin).use(markdownItMathjax3).use(markdownItFootnote);
    },
  },
  themeConfig: {
    nav: navConfig,
    search: {
      provider: "local",
    },
    lastUpdated: {
      text: "最后更新于",
    },
    outline: {
      level: [1, 3],
    },
    logo: "/favicon.ico",
    socialLinks: [{ icon: "github", link: githubURL }],
  },
});
