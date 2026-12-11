#!/usr/bin/env bash
set -euo pipefail

TARGET_ROOT="${1:-$HOME/.gemini/config/skills}"
TMP_DIR="$(mktemp -d)"

cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

if ! command -v git >/dev/null 2>&1; then
  echo "git is required to install cove-design and design-pro skills." >&2
  exit 1
fi

mkdir -p "$TARGET_ROOT"

install_repo_subdir() {
  local repo_url="$1"
  local subdir="$2"
  local skill_name="$3"
  local clone_dir="$TMP_DIR/$skill_name"
  local dest_dir="$TARGET_ROOT/$skill_name"

  echo "Installing $skill_name into $dest_dir..."
  git clone --depth 1 --quiet "$repo_url" "$clone_dir"
  rm -rf "$dest_dir"
  if [ -n "$subdir" ]; then
    cp -R "$clone_dir/$subdir" "$dest_dir"
  else
    cp -R "$clone_dir" "$dest_dir"
    rm -rf "$dest_dir/.git"
  fi
}

install_repo_subdir "https://github.com/yldst-dev/cove-design.git" "skills/cove-design" "cove-design"
install_repo_subdir "https://github.com/yldst-dev/design-pro.git" "" "design-pro"
install_repo_subdir "https://github.com/google-gemini/demolab.git" "skills/gemini-frontend-design" "gemini-frontend-design"
install_repo_subdir "https://github.com/yetone/kill-ai-slop.git" "skill" "kill-ai-slop"

echo ""
echo "Installed cove-design, design-pro, gemini-frontend-design, and kill-ai-slop in:"
echo "  $TARGET_ROOT"
echo "Live specification index: https://cove.design.yldst.com/llms.txt"
