# 使用稳定版精简运行环境，Go 二进制由 make build 生成。
# 从 ECR Public 拉取 Docker Official Images，避免依赖 Docker Hub 的直连网络。
# 可通过 --build-arg BASE_IMAGE=... 使用其他镜像源或内部仓库。
ARG BASE_IMAGE=public.ecr.aws/docker/library/debian:13-slim
FROM ${BASE_IMAGE}

# MongoDB TLS、外部 HTTPS 请求需要系统 CA 证书。
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# 将编译好的可执行文件复制到容器中
COPY run /app/

# 设置工作目录
WORKDIR /app

# 服务监听非特权端口，无需使用 root 身份。
USER 10001:10001

# 暴露程序运行的端口
EXPOSE 8000

# 数据库配置通过环境变量在运行时传入，例如：
#   MONGODB_URI=mongodb://user:pass@host:27017
#   MONGODB_DATABASE=ysgame
# 使用方式：docker run -e MONGODB_URI=... -e MONGODB_DATABASE=... 或 --env-file .env

# 指定容器启动时执行的命令
CMD ["./run"]
