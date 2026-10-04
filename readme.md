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

页面通过共用 `web/src/components/legal-page` 排版，域名与联系邮箱集中在 `web/src/site.ts`。Piko Games 的说明覆盖本地存档及支持版本中的可选私有 CloudKit 同步；语言、声音、震动设置仍留在设备上。当前未接入广告和统计 SDK；其他游戏的 AdMob / Firebase 条款仅适用于实际接入的服务，发布前需核对已上线游戏的 SDK 清单。后续接入广告、统计或内购时，同步更新政策、页面日期及商店隐私披露；不能仅增加政策文案而省略必要的权限或同意流程。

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
