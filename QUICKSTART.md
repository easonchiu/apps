# 快速开始

## 环境

安装 Node.js 24 LTS、npm 11 和 Go 1.27。使用 nvm 时：

```sh
cd web
nvm install
nvm use
cd ..
```

## 首次安装

```sh
make install
```

项目统一使用 npm，提交 `web/package-lock.json`。安装使用 `npm ci`；更新依赖时使用 `npm install` 并提交同步更新的锁文件。

## 本地开发

只开发前端：

```sh
make web-dev
```

访问 http://localhost:5173。前端 `/wwwapi` 请求代理到 8000 端口；如需反馈和管理员 API，同时在另一个终端启动后端：

```sh
make start
```

也可以直接访问 http://localhost:8000 查看 Go 内嵌的生产构建。前端源码更新后，重新 `make start` 才会更新这份内嵌页面；5173 的开发服务器支持热更新。

使用 Air 自动重启 Go 时，先 `make web-build`，再执行 `air`；Air 不监听 `web/node_modules` 或生成的 `ui/dist`。

## 数据库和认证

MongoDB Server 需为 4.4 或更新版本。启动时通过环境变量指定 `MONGODB_URI`、`MONGODB_DATABASE`，以及 `ADMIN_USERNAME`、`ADMIN_PASSWORD`、`JWT_SECRET`。Docker 部署示例在 `docker-compose.example.yml`；其中的示例账号和密钥应替换成自己的配置。

未配置 MongoDB 时，默认尝试 `mongodb://localhost:27018`。数据库不可用时静态网站仍可启动，反馈存储需要有效数据库连接。

## 验证

```sh
make check
```

此命令会先构建前端，再运行 ESLint、Vitest、Go 测试和 `go vet`。测试覆盖前端懒加载导航、后台请求取消和刷新，以及旧反馈 BSON 数据、HTTP 路由和认证检查。

本地数据库集成测试使用独立且自动清理的测试库，不修改 App 使用的数据库：

```sh
APPS_TEST_MONGODB_URI=mongodb://127.0.0.1:27018 go test -race -count=1 ./...
```

默认 `make check` 不连接数据库；没有设置测试 URI 时跳过数据库集成测试。

## 生产构建

```sh
make build
```

先构建前端到 `ui/dist`，再生成静态链接的 Linux amd64 二进制 `./run`，可直接交给现有 Docker 发布流程。`make run` 用于 Linux 上运行这个二进制；macOS 本地运行使用 `make start`。

```sh
make docker
```

此命令会构建并推送镜像到 makefile 中已有的镜像仓库，属于发布操作。只构建本地镜像时：

```sh
make docker-build IMAGE=ysgame:local
```

默认从 ECR Public 拉取 `public.ecr.aws/docker/library/debian:13-slim`，避免 Docker Hub 连接被重置时出现 `registry-1.docker.io ... EOF`。也可指定其他可访问的基础镜像：

```sh
make docker-build IMAGE=ysgame:local BASE_IMAGE=debian:13-slim
# 直接调用 Docker 时，使用 --build-arg BASE_IMAGE=你的基础镜像地址。
```

容器监听 8000，内含 TLS 证书并以非 root 身份运行。应用设置、数据库连接通过运行时环境变量传入。
