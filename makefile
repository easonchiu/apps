.PHONY: all build check dev clean install web-dev web-build run docker-build docker start start-bg stop

# 避免终端固定的 GOROOT 混入其他版本；由 go 根据 go.mod 选择匹配的工具链。
unexport GOROOT

IMAGE ?= crpi-1q6uj003eu6yxxye.cn-shanghai.personal.cr.aliyuncs.com/yaoshang/www:latest
BASE_IMAGE ?= public.ecr.aws/docker/library/debian:13-slim

# 安装依赖
install:
	cd web && npm ci

# 开发模式 - 只运行前端开发服务器
web-dev:
	cd web && npm run dev

# 构建前端
web-build:
	cd web && npm run build

# 开发模式 - 运行 Go 服务器（需要先构建前端）
dev: web-build
	go run main.go

# 生产构建：先更新内嵌网页，再编译 Linux amd64 二进制。
build: web-build
	GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -o ./run -tags=jsoniter -trimpath -ldflags '-s -w'

docker-build: build
	docker build --platform linux/amd64 --rm --build-arg BASE_IMAGE="$(BASE_IMAGE)" -t "$(IMAGE)" .

docker: docker-build
	docker push "$(IMAGE)"
	rm -f ./run

# 本地用 Docker 跑（需先 make docker 或已有镜像）。数据库环境变量示例：
# docker run -p 8000:8000 -e MONGODB_URI=mongodb://host:27017 -e MONGODB_DATABASE=ysgame crpi-1q6uj003eu6yxxye.cn-shanghai.personal.cr.aliyuncs.com/yaoshang/www:latest
# 或使用 env 文件：docker run -p 8000:8000 --env-file .env ...

# 本地运行
run:
	./run

# 验证前端质量、后端测试与静态检查；先生成 embed 所需的资源。
check: web-build
	cd web && npm run lint
	cd web && npm test
	go test ./...
	go vet ./...

# 清理构建产物
clean:
	rm -rf web/node_modules
	rm -rf ui/dist
	rm -rf dist
	rm -rf tmp
	rm -f ./ysgame
	rm -f ./run

# 完整构建流程（从零开始）
all:
	$(MAKE) clean
	$(MAKE) install
	$(MAKE) build

# 快速启动（前台运行，用于开发）
start: web-build
	@echo "启动服务器（前台运行，按 Ctrl+C 停止）..."
	go run main.go

# 后台启动（用于长期运行）
start-bg: web-build
	@echo "启动服务器（后台运行）..."
	@nohup go run main.go > /tmp/ysgame.log 2>&1 & echo $$! > /tmp/ysgame.pid
	@echo "服务器已在后台启动，PID: $$(cat /tmp/ysgame.pid)"
	@echo "日志文件: /tmp/ysgame.log"
	@echo "停止服务器: make stop"

# 停止后台服务器
stop:
	@if [ -f /tmp/ysgame.pid ]; then \
		PID=$$(cat /tmp/ysgame.pid); \
		if ps -p $$PID > /dev/null 2>&1; then \
			kill $$PID && echo "已停止服务器 (PID: $$PID)"; \
		else \
			echo "服务器进程不存在"; \
		fi; \
		rm -f /tmp/ysgame.pid; \
	else \
		echo "未找到 PID 文件，尝试查找并停止所有相关进程..."; \
		pkill -f "go run main.go" || pkill main || echo "未找到运行中的服务器"; \
	fi
