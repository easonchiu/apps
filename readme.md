# YSGame Studio 官网

官网使用 React + TypeScript + Vite，后端使用 Go + Gin；前端构建结果通过 `embed` 打进 Go 二进制。MongoDB 用于保存玩家反馈。

## 运行环境

- Node.js 24 LTS、npm 11（`web/.nvmrc` 和 `web/package.json` 声明版本要求）
- Go 1.27，`go.mod` 选择工具链 1.27.1
- MongoDB Server 4.4 或更新版本（MongoDB Go Driver v2.9 的最低要求）
- 容器运行环境：Debian 13 slim，包含 HTTPS/TLS 所需的 CA 证书

前端使用 React 19.3、React Router 7.18、Vite 8.3、TypeScript 6.0、ESLint 10。TypeScript 暂时保持 6.0，因为当前 `typescript-eslint` 的支持范围为 `<6.1`；不要直接升级到 7.x。

## 开发与检查

```sh
make install          # 按 npm 锁文件安装前端依赖
make web-dev          # http://localhost:5173
make start            # Go + 内嵌前端：http://localhost:8000
make check            # 前端 lint / 测试 / 构建，Go 测试和 vet
```

前端开发服务器将 `/wwwapi` 代理到 `http://127.0.0.1:8000`。测试反馈与管理接口时，另开终端运行 `make start`。

MongoDB 配置使用 `MONGODB_URI`、`MONGODB_DATABASE`；管理员配置使用 `ADMIN_USERNAME`、`ADMIN_PASSWORD`、`JWT_SECRET`。本地默认 MongoDB 地址保持 `mongodb://localhost:27018`。环境变量文件不进入版本控制。

详细步骤见 [QUICKSTART.md](QUICKSTART.md)，前端说明见 [web/README.md](web/README.md)。

## 隐私政策与服务条款

- 隐私政策：`https://www.yaoshang.tech/privacy`
- 服务条款：`https://www.yaoshang.tech/terms`

页面源码分别位于 `web/src/pages/privacy/index.tsx` 和 `web/src/pages/terms/index.tsx`，通过共用 `web/src/components/legal-page/index.tsx` 排版并维护更新日期，域名与联系邮箱集中在 `web/src/site.ts`。本仓库本地路径为 `/Users/zhaozhida/Documents/yaoshang/apps`。

这两个页面作为 YSGAME Studio 开发或发行的游戏、移动应用及官网的共用政策，按各游戏实际提供的存档、云同步、广告、统计和购买功能适用。共用文案描述横幅、插屏、激励视频、奖励条件及隐私选择的一般规则，并按实际集成列出 TradPlus、Unity Ads、AdMob、Firebase 等服务。

具体游戏的 SDK 清单、是否开启个性化或跟踪、奖励内容、设置入口和拒绝后的功能变化，应由该游戏的隐私告知、设置和商店披露准确说明。新增游戏可以沿用共用政策；新增服务商、数据类型、用途或其他重要处理变化时，需要补充对应披露并取得必要的同意，不能用共用政策提前授权未知的数据处理。调整这两个页面时同步更新共用页面日期，并核对 App 内实际行为。修改完成后在 `web` 目录运行 `npm run check`。构建后的页面进入 `ui/dist`，再由 Go embed 打包，发布后核验以上两个线上地址的日期与正文。

## 构建与容器

```sh
make build           # 先生成 ui/dist，再编译 Linux amd64 二进制 ./run
make docker          # 构建后生成镜像并推送现有配置的镜像仓库
```

`make docker` 会推送镜像，只在准备发布时执行。Dockerfile 使用预先构建的 `run`，镜像内以非 root 身份运行，监听 8000 端口。`.dockerignore` 仅允许二进制和 Dockerfile 进入构建上下文。

## MongoDB 驱动迁移

驱动已由 v1 切换为 v2；数据库名、集合名、BSON 字段及 API 中的 ObjectID 字符串格式保持兼容，不需要修改已有反馈数据。开发阶段用旧 BSON 样本和 HTTP 回归测试覆盖这些约束。发布前确认线上 MongoDB Server 至少为 4.4；本地自动化测试不连接线上数据库。

依赖安全检查：前端执行 `cd web && npm run audit:deps`（OSV API，检查完整锁文件）；后端使用 `govulncheck` 检查可达调用。在线安全检查与离线单元测试分开，避免网络影响日常 `make check`。

迁移依据：[MongoDB 官方升级说明](https://www.mongodb.com/docs/drivers/go/current/reference/upgrade/)、[Vite 8 升级说明](https://vite.dev/guide/migration)。
