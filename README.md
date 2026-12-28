# eai-homepage

极简中的极简的个人主页（https://lantianyou.com），风格参考 [ssi.inc](https://ssi.inc/)：纯白底、黑字、窄栏小字、目录式列表，一屏读完不用翻页。

## 技术栈

| 工具                                              | 用途                                                         |
| ------------------------------------------------- | ------------------------------------------------------------ |
| [VitePress 2](https://vitepress.dev/) (alpha)     | 静态站点生成，自带极简自定义主题（`docs/.vitepress/theme/`） |
| Vue 3 + Vite 8 / Rolldown                         | 组件与构建内核（VitePress 2 自带）                           |
| [TypeScript 7](https://www.typescriptlang.org/)   | 原生编译器，负责 `.ts` 类型检查（`pnpm typecheck`）          |
| [Vite+](https://viteplus.dev/)                    | `vp check`（Oxlint + Oxfmt），统一格式化与 lint              |
| [Tailwind CSS 4](https://tailwindcss.com/)        | 样式：组件用工具类，tokens 与排版样式在 `styles.css`         |
| [prek](https://github.com/j178/prek)              | Git hooks（YAML/JSON/空白检查、typos、WebP、oxfmt、oxlint）  |
| [Cloudflare Pages](https://pages.cloudflare.com/) | 生产部署（wrangler + GitHub Actions CI/CD）                  |

## 常用命令

```sh
pnpm install        # 安装依赖
pnpm dev            # 本地开发 (VitePress dev server)
pnpm build          # 构建到 docs/.vitepress/dist
pnpm check          # vp check: 格式 + lint
pnpm typecheck      # TypeScript 7 (tsc --noEmit)
pnpm deploy         # 构建（PUBLIC_BUILD=1）并用 wrangler 发布到 Cloudflare Pages
```

## 改内容

| 想改什么                     | 改哪里                                                  |
| ---------------------------- | ------------------------------------------------------- |
| 首页文案与文章列表           | `docs/index.md`                                         |
| 名字、底部联系链接、SEO 描述 | `docs/.vitepress/theme/options.ts`                      |
| 样式（tokens、字体、动效）   | `docs/.vitepress/theme/styles.css`（Tailwind `@theme`） |
| 交互式工具页（如 `/poker`）  | `docs/.vitepress/theme/*.vue` + `docs/<slug>.md`        |
| favicon                      | `docs/public/favicon.svg`                               |

## CI / CD 与部署到 Cloudflare

- **PR / 非 main 分支**：`.github/workflows/ci.yml` 与 `typos.yml` 自动执行 `pnpm check`、`pnpm typecheck`、`PUBLIC_BUILD=1 pnpm build` 与拼写检查。
- **推送到 `main`**：`.github/workflows/deploy.yml` 跑完检查与构建后自动发布到 Cloudflare Pages（项目名 `eai-homepage`）。
- **本地手动发布**：执行 `pnpm deploy`（需先完成 `pnpm exec wrangler login`）。

## Git hooks

```sh
brew install prek
prek install        # 激活 hooks
prek run --all-files
```
