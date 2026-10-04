# YSGame Studio Web

React 19.3 + TypeScript 6.0 + React Router 7.18 + Vite 8.3，使用原生 CSS。开发与构建要求 Node.js 24 LTS、npm 11。

```sh
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run audit:deps # 从 OSV 查询全部锁定依赖，需联网
npm test          # Vitest + Testing Library，Happy DOM 环境
npm run build     # 输出到 ../ui/dist，由 Go embed 加载
npm run check     # 依次运行 lint、测试和生产构建
```

项目仅使用 `package-lock.json` 锁定依赖。TypeScript 保持 6.0，以兼容当前 `typescript-eslint`；更新依赖需同时验证 `npm run check`。

## 目录

- `src/components`：页头、页脚、共用布局和下载按钮
- `src/pages`：首页、游戏详情、隐私、联系、反馈及后台
- `src/pages/admin/feedbacks/use-feedbacks.ts`：反馈列表的请求与取消逻辑
- `src/types/game.ts`：游戏展示数据
- `src/App.tsx`：路由装配；首页直接加载，其余页面按路由加载
- `public`：无需打包处理的静态资源

公开页面共用一个布局，加载详情页时保留页头和页脚；管理页面不使用公开布局。反馈请求在筛选变化和离开页面时取消，防止旧结果覆盖新的列表。

## 路由

`/`、`/games/:gameId`、`/privacy`、`/contact`、`/feedback`、`/admin`、`/admin/feedbacks`，其他路径显示 404 页面。

开发服务器把 `/wwwapi` 代理到 `http://127.0.0.1:8000`。要测试 API，在仓库根目录另开终端执行 `make start`。

## Go 集成

构建输出为 `../ui/dist`。Go 将该目录嵌入二进制并提供静态文件与 SPA 深链接。仓库根目录的 `make build` 会先构建网页，再生成 Linux amd64 的 `run`，避免把旧网页打包进发布文件。

## 新增游戏

在 `src/types/game.ts` 的 `games` 数据中添加稳定的 `id`、名称、描述、图标、截图、App Store 链接及正文。通用详情页自动读取这些字段，无需新增路由。
