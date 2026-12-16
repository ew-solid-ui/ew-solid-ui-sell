#!/usr/bin/env bash
# 一键部署到 GitHub：初始化仓库 → 提交 → 推送到 main → 确保 Pages 走 Actions 构建
# 用法：./scripts/deploy-github.sh "提交说明"
# token 优先取环境变量 GITHUB_TOKEN，其次读取 .trae/.config 中的 “git token”
set -euo pipefail

REPO_SLUG="ew-solid-ui/ew-solid-ui-sell"
BRANCH="main"
COMMIT_MSG="${1:-chore: deploy}"
CONFIG_FILE="${GITHUB_CONFIG_FILE:-/Users/eveningwater/Desktop/eveningwater-open-project/ew-color-picker-v2/.trae/.config}"

cd "$(dirname "$0")/.."

TOKEN="${GITHUB_TOKEN:-}"
if [ -z "$TOKEN" ] && [ -f "$CONFIG_FILE" ]; then
  TOKEN="$(awk -F': *' '/^git token/ {print $2}' "$CONFIG_FILE" | tr -d '[:space:]')"
fi
if [ -z "$TOKEN" ]; then
  echo "未找到 GitHub token：请设置 GITHUB_TOKEN，或在 $CONFIG_FILE 中配置 git token" >&2
  exit 1
fi

# 1. 本地仓库初始化
if [ ! -d .git ]; then
  git init -q
  git checkout -q -b "$BRANCH"
fi

git add -A
if ! git diff --cached --quiet; then
  git -c user.name="eveningwater" -c user.email="eveningwater@users.noreply.github.com" \
    commit -q -m "$COMMIT_MSG"
else
  echo "没有需要提交的改动，直接推送当前分支"
fi

# 2. 通过 token 推送，避免把 token 写进 .git/config
git push "https://x-access-token:${TOKEN}@github.com/${REPO_SLUG}.git" "HEAD:${BRANCH}"

# 3. 确保 Pages 使用 GitHub Actions 作为构建来源（已启用时接口返回 409，可忽略）
API="https://api.github.com/repos/${REPO_SLUG}/pages"
STATUS="$(curl -s -o /tmp/ew-sell-pages.json -w '%{http_code}' \
  -H "Authorization: Bearer ${TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  "$API" || true)"

if [ "$STATUS" = "404" ]; then
  curl -s -o /tmp/ew-sell-pages.json -w '%{http_code}\n' \
    -X POST \
    -H "Authorization: Bearer ${TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    -H "Content-Type: application/json" \
    -d '{"build_type":"workflow"}' \
    "$API" >/dev/null
  echo "已启用 GitHub Pages（Actions 构建）"
elif [ "$STATUS" = "200" ]; then
  echo "GitHub Pages 已启用（Actions 构建）"
else
  echo "Pages 状态检查返回 ${STATUS}，若构建未触发请到仓库 Settings → Pages 手动选择 GitHub Actions"
fi

echo "推送完成：https://github.com/${REPO_SLUG}"
echo "Actions 构建完成后访问：https://ew-solid-ui.github.io/ew-solid-ui-sell/"