#!/data/data/com.termux/files/usr/bin/bash
# 手机端油猴脚本收件箱 -> GitHub 自动推送（电脑端 D:\脚本收件箱 机制的 Termux 版）
#
# 一次性安装（在 Termux 里执行）：
#   pkg update -y && pkg install -y git inotify-tools termux-services
#   termux-change-repo        # 国内建议选清华/阿里镜像
#   bash 本脚本 --setup       # 首次：克隆仓库 + 写凭据说明
#
# 日常使用：
#   bash 本脚本 --once        # 手动跑一轮：摄取->提交->推送->核验->删原件
#   bash 本脚本 --watch       # 前台常驻监听（调试用）
#   保活 + 监听合并跑：        bash 本脚本 --daemon
#
# 建议配 Termux:Boot 开机自启（详见文末注释）。
# 收件箱固定为 ~/脚本收件箱；把脚本用文件管理器复制进来即可。
#
# ====== 配置区（按需修改） ======
REPO_URL="https://github.com/Jimmy88666888/Script-updated.git"
BRANCH="main"
REPO_DIR="$HOME/script-repo"          # 手机上的仓库副本位置
INBOX_DIR="$HOME/脚本收件箱"           # 投递目录
TOKEN=""                              # 留空则用 git credential store 里已存的
BLACKLIST="auto-push.ps1 .gitignore LICENSE README.md"
DEBOUNCE=8
# =================================

set -u

log() { printf '%s [INFO] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$1"; }
warn() { printf '%s [WARN] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$1"; }

g() { git -C "$REPO_DIR" "$@"; }

setup() {
    if [ ! -d "$REPO_DIR/.git" ]; then
        log "克隆仓库到 $REPO_DIR ..."
        git clone --branch "$BRANCH" "$REPO_URL" "$REPO_DIR" || { warn "克隆失败"; exit 1; }
    fi
    mkdir -p "$INBOX_DIR"
    git -C "$REPO_DIR" config user.name "Jackson"
    git -C "$REPO_DIR" config user.email "306497505+Jimmy88666888@users.noreply.github.com"
    if [ ! -f "$HOME/.git-credentials" ]; then
        cat <<'EOT'
未找到保存的凭据。二选一：
  A. 令牌走 HTTPS（推荐，复用电脑端同款 fine-grained token）：
     git config --global credential.helper store
     echo "https://Jimmy88666888:你的TOKEN@github.com" > ~/.git-credentials
     chmod 600 ~/.git-credentials
  B. SSH：ssh-keygen -t ed25519 后把 ~/.ssh/id_ed25519.pub 加进 GitHub。
配置好后重新运行 --once 验证。
EOT
    else
        log "凭据文件已存在"
    fi
    log "setup 完成"
}

# 与电脑端一致的 LocalSend 重名归一：xxx (1).user.js -> xxx.user.js
normalize_name() {
    local stem="${1%.user.js}" before
    while :; do
        before="$stem"
        stem="$(printf '%s' "$stem" | sed -E 's/[[:space:]]*[(（][0-9一二三四五六七八九十]+[)）][[:space:]]*$//')"
        stem="$(printf '%s' "$stem" | sed -E 's/[-_ ](copy|副本|冲突文件|已接收|来自)[^ ]*$//')"
        stem="$(printf '%s' "$stem" | sed -E 's/[-_ ][0-9]{1,3}$//')"
        [ "$stem" = "$before" ] && break
    done
    [ -z "$stem" ] && stem="${1%.user.js}"
    printf '%s.user.js' "$stem"
}

version_of() { grep -m1 -E '^[[:space:]]*//[[:space:]]*@version[[:space:]]+' "$1" 2>/dev/null | awk '{print $NF}'; }

sync_once() {
    [ -d "$REPO_DIR/.git" ] || { warn "仓库不存在，先跑 --setup"; return 1; }
    g fetch origin "$BRANCH" >/dev/null 2>&1

    for f in "$INBOX_DIR"/*.js; do
        [ -e "$f" ] || continue
        # 跳过写入未满 5 秒的文件（可能还在传输）
        [ $(( $(date +%s) - $(stat -c %Y "$f") )) -lt 5 ] && continue
        base="$(basename "$f")"
        case " $BLACKLIST " in *" $base "*) warn "关键文件同名，跳过：$base"; continue;; esac

        main="$(normalize_name "$base")"
        dest="$REPO_DIR/$main"

        if [ "$base" != "$main" ]; then
            if [ -f "$INBOX_DIR/$main" ]; then
                if [ "$(stat -c %Y "$f")" -le "$(stat -c %Y "$INBOX_DIR/$main")" ]; then
                    rm -f "$f"; log "重复送达（较旧）已清理：$base"; continue
                fi
                mv -f "$f" "$INBOX_DIR/$main"; log "重复送达（较新）已合并：$base -> $main"
                f="$INBOX_DIR/$main"; base="$main"
            elif [ -f "$dest" ]; then
                if [ "$(git hash-object "$f")" = "$(git hash-object "$dest")" ]; then
                    rm -f "$f"; log "同内容重复送达已清理：$base"; continue
                fi
                mv -f "$f" "$dest"; log "已按主名摄取：$base -> $main"; continue
            fi
        fi

        if [ -f "$dest" ]; then
            if [ "$(git hash-object "$f")" = "$(git hash-object "$dest")" ]; then
                continue   # 等核验阶段删
            fi
            oldv="$(version_of "$dest")"; newv="$(version_of "$f")"
            if [ -n "$oldv" ] && [ -n "$newv" ] && [ "$oldv" != "$newv" ]; then
                adir="$REPO_DIR/${main%.user.js}"
                afile="$adir/$oldv.user.js"
                if [ ! -f "$afile" ]; then
                    mkdir -p "$adir"
                    g show "HEAD:$main" > "$afile" 2>/dev/null && log "已归档旧版：$main v$oldv"
                fi
            fi
        fi
        cp -f "$f" "$dest" && log "已摄取进仓库：$main（$(stat -c %s "$f") B）"
    done

    g add -A >/dev/null 2>&1
    if ! g diff --cached --quiet; then
        changed="$(g diff --cached --name-only | paste -sd ', ' -)"
        g commit -m "auto: update userscripts $(date '+%Y-%m-%d %H:%M:%S')" -m "changed: $changed" >/dev/null
        log "已提交：$changed"
    else
        log "无新改动"
    fi

    ahead="$(g rev-list --count "origin/$BRANCH..HEAD" 2>/dev/null || echo 0)"
    if [ "$ahead" != "0" ]; then
        if g push origin "HEAD:$BRANCH" >/dev/null 2>&1; then
            log "已推送到 origin/$BRANCH"
        else
            warn "推送失败（网络/凭据），提交保留在本地，下轮自动重试"
            return 1
        fi
    fi

    # 核验清理：原件哈希 == 远端 blob 才删
    g fetch origin "$BRANCH" >/dev/null 2>&1
    for f in "$INBOX_DIR"/*.js; do
        [ -e "$f" ] || continue
        base="$(basename "$f")"
        rhash="$(g rev-parse "origin/$BRANCH:$base" 2>/dev/null)" || continue
        [ "$(git hash-object "$f")" = "$rhash" ] && { rm -f "$f"; log "远端核验一致，原件已删除：$base"; }
    done
}

watch_loop() {
    mkdir -p "$INBOX_DIR"
    log "监听 $INBOX_DIR 中（防抖 ${DEBOUNCE}s）..."
    sync_once
    inotifywait -m -e close_write,moved_to,create --format '%f' "$INBOX_DIR" |
    while read -r _; do
        sleep "$DEBOUNCE"
        # 排空防抖窗口内的后续事件
        while read -r -t 1 _; do :; done
        sync_once
    done
}

daemon() {
    termux-wake-lock 2>/dev/null || true
    watch_loop
}

case "${1:-}" in
    --setup)  setup ;;
    --once)   sync_once ;;
    --watch)  watch_loop ;;
    --daemon) daemon ;;
    *) sed -n '2,20p' "$0"; ;;
esac
