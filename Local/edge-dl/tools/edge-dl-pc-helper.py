#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
EdgeDL-PC 本地助手（Local Helper）
=================================
配合 edge-dl-pc.user.js 使用，负责浏览器做不到的事：
  1. 把下载任务交给 Mister Download Manager（MDM，兼容 IDM 命令行开关）
  2. 把下载任务交给 Internet Download Manager（IDM）
  3. 通过 JSON-RPC 调用本机 aria2（自动从 aria2.conf 读取 rpc-secret）
  4. 页面级视频解析下载（yt-dlp / MDM CLI），支持 m3u8、B站、YouTube 等
  5. 把流地址推给本机播放器（VLC / mpv / PotPlayer）
  6. 回传下载进度，供油猴脚本渲染任务面板

只监听 127.0.0.1，不对外网提供服务。

用法：
    python edge-dl-pc-helper.py            前台启动（调试用）
    pythonw edge-dl-pc-helper.py           后台静默运行
    python edge-dl-pc-helper.py --selftest 只探测后端环境，不启动服务
    python edge-dl-pc-helper.py --show-token  打印当前令牌与端口

配置与日志目录：%LOCALAPPDATA%\\EdgeDL-PC\\
"""

from __future__ import annotations

import base64
import json
import os
import re
import secrets
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import winreg
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen

VERSION = "1.1.2"
APP_NAME = "EdgeDL-PC"
IS_WIN = os.name == "nt"

# --------------------------------------------------------------------------
# 路径
# --------------------------------------------------------------------------

def appdata_local() -> Path:
    for k in ("LOCALAPPDATA", "APPDATA"):
        v = os.environ.get(k)
        if v:
            return Path(v)
    return Path.home() / "AppData" / "Local"


CONFIG_DIR = appdata_local() / APP_NAME
CONFIG_FILE = CONFIG_DIR / "config.json"
LOG_FILE = CONFIG_DIR / "helper.log"
CREATE_NO_WINDOW = 0x08000000 if IS_WIN else 0

DEFAULT_CONFIG = {
    "port": 47631,
    "host": "127.0.0.1",
    "token": "",
    # 只允许浏览器扩展来源调用（网页无法伪造 Origin，可挡住普通网页的乱投任务）
    "allow_extension_origins": True,
    "allow_origins": [],
    # 空 = 自动：优先沿用 aria2.conf 的 dir，否则用系统下载目录
    "download_dir": "",
    "aria2": {
        "enabled": True,
        "conf_path": str(Path.home() / ".aria2" / "aria2.conf"),
        "fallback_url": "http://127.0.0.1:6800/jsonrpc",
        "split": 8,
        "max_connection_per_server": 8,
    },
    "mdm": {"enabled": True, "exe": "", "cli": "", "use_app": True},
    "idm": {"enabled": True, "exe": ""},
    "bitcomet": {"enabled": True, "exe": ""},
    "video": {
        # auto | ytdlp | mdm
        "engine": "auto",
        "quality": "best",          # best | 1080 | 720 | 480 | audio
        "cookies_from_browser": "edge",   # 留空则不使用浏览器 Cookie
        "ffmpeg": "",
        "extra_args": ["--no-playlist", "--embed-metadata"],
    },
    "player": {"preferred": "", "cookies_from_browser": "edge"},
    "log_level": "info",
}


def log(msg: str) -> None:
    line = f"[{datetime.now():%Y-%m-%d %H:%M:%S}] {msg}"
    try:
        CONFIG_DIR.mkdir(parents=True, exist_ok=True)
        if LOG_FILE.exists() and LOG_FILE.stat().st_size > 1_500_000:
            LOG_FILE.write_bytes(LOG_FILE.read_bytes()[-400_000:])
        with open(LOG_FILE, "a", encoding="utf-8", errors="replace") as f:
            f.write(line + "\n")
    except Exception:
        pass
    if "--quiet" not in sys.argv:
        try:
            print(line, flush=True)
        except Exception:
            pass


def _merge(base: dict, over: dict) -> dict:
    out = dict(base)
    for k, v in (over or {}).items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = _merge(out[k], v)
        else:
            out[k] = v
    return out


def load_config() -> dict:
    cfg = json.loads(json.dumps(DEFAULT_CONFIG))
    try:
        if CONFIG_FILE.exists():
            cfg = _merge(cfg, json.loads(CONFIG_FILE.read_text(encoding="utf-8")))
    except Exception as e:
        log(f"配置读取失败，使用默认值: {e}")
    if not cfg.get("token"):
        cfg["token"] = secrets.token_urlsafe(24)
        save_config(cfg)
    return cfg


def save_config(cfg: dict) -> None:
    try:
        CONFIG_DIR.mkdir(parents=True, exist_ok=True)
        CONFIG_FILE.write_text(json.dumps(cfg, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception as e:
        log(f"配置写入失败: {e}")


CFG = load_config()

# --------------------------------------------------------------------------
# 后端探测
# --------------------------------------------------------------------------

_DLG = {}


def _which(*names: str) -> str:
    for n in names:
        p = shutil.which(n)
        if p:
            return str(Path(p).resolve())
    return ""


def _registry_lookup(display_keywords: list[str]) -> list[dict]:
    """从卸载项注册表里找安装位置，避免硬编码盘符。"""
    found = []
    if not IS_WIN:
        return found
    roots = [
        (winreg.HLM if False else winreg.HKEY_LOCAL_MACHINE, winreg.KEY_WOW64_64KEY),
        (winreg.HKEY_LOCAL_MACHINE, winreg.KEY_WOW64_32KEY),
        (winreg.HKEY_CURRENT_USER, 0),
    ]
    base = r"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall"
    for hive, flag in roots:
        try:
            with winreg.OpenKey(hive, base, 0, winreg.KEY_READ | flag) as k:
                for i in range(winreg.QueryInfoKey(k)[0]):
                    try:
                        sub = winreg.EnumKey(k, i)
                        with winreg.OpenKey(k, sub, 0, winreg.KEY_READ | flag) as sk:
                            vals = {}
                            for name in ("DisplayName", "InstallLocation", "DisplayIcon"):
                                try:
                                    vals[name] = winreg.QueryValueEx(sk, name)[0]
                                except OSError:
                                    vals[name] = ""
                            dn = str(vals.get("DisplayName") or "")
                            if any(kw.lower() in dn.lower() for kw in display_keywords):
                                found.append(vals)
                    except OSError:
                        continue
        except OSError:
            continue
    return found


def read_aria2_conf() -> dict:
    """解析 aria2.conf，拿到 secret / 端口 / 下载目录。"""
    info = {"secret": "", "port": 0, "dir": "", "enabled": False, "conf": ""}
    conf_path = CFG["aria2"].get("conf_path") or ""
    p = Path(os.path.expandvars(os.path.expanduser(conf_path))) if conf_path else None
    if p and p.exists():
        try:
            for raw in p.read_text(encoding="utf-8", errors="replace").splitlines():
                t = raw.strip()
                if not t or t.startswith("#") or "=" not in t:
                    continue
                k, v = t.split("=", 1)
                k, v = k.strip(), v.strip().strip('"')
                if k == "rpc-secret":
                    info["secret"] = v
                elif k == "rpc-listen-port":
                    info["port"] = int(v or 0)
                elif k == "dir":
                    info["dir"] = v
                elif k == "enable-rpc":
                    info["enabled"] = v.lower() == "true"
            info["conf"] = str(p)
        except Exception as e:
            log(f"aria2.conf 解析失败: {e}")
    if not info["port"]:
        info["port"] = 6800
    return info


def download_dir() -> str:
    d = (CFG.get("download_dir") or "").strip()
    if d:
        return os.path.expandvars(os.path.expanduser(d))
    a = read_aria2_conf()
    if a.get("dir"):
        return a["dir"]
    dl = Path.home() / "Downloads"
    return str(dl)


def discover(force: bool = False) -> dict:
    # 程序可能被临时安装/卸载，缓存超过 2 分钟自动重探
    if _DLG and not force and (time.time() - _DLG.get("ts", 0)) < 120:
        return _DLG
    aria = read_aria2_conf()
    d = {"ts": time.time()}

    # MDM：先看配置，再看注册表，最后扫常见目录
    mdm_exe = (CFG["mdm"].get("exe") or "").strip()
    mdm_cli = (CFG["mdm"].get("cli") or "").strip()
    if not mdm_exe:
        for vals in _registry_lookup(["Mister Download Manager"]):
            loc = (vals.get("InstallLocation") or "").strip()
            icon = (vals.get("DisplayIcon") or "").strip()
            cand = Path(loc) / "misterdownloadmanager.exe" if loc else None
            if cand and cand.exists():
                mdm_exe = str(cand)
            elif icon.lower().endswith(".exe") and Path(icon).exists():
                mdm_exe = icon
            if mdm_exe:
                break
    if mdm_exe and not mdm_cli:
        c = Path(mdm_exe).parent / "misterdownloadmanager-cli.exe"
        if c.exists():
            mdm_cli = str(c)
    d["mdm"] = {
        "available": bool(mdm_exe and Path(mdm_exe).exists()) and CFG["mdm"].get("enabled", True),
        "exe": mdm_exe,
        "cli": mdm_cli,
        "app_handoff": bool(CFG["mdm"].get("use_app", True) and mdm_exe),
    }

    idm_exe = (CFG["idm"].get("exe") or "").strip()
    if not idm_exe:
        for vals in _registry_lookup(["Internet Download Manager"]):
            icon = (vals.get("DisplayIcon") or "").strip()
            if icon and Path(icon).exists():
                idm_exe = icon
                break
    if not idm_exe:
        for c in (r"C:\Program Files (x86)\Internet Download Manager\IDMan.exe",
                  r"C:\Program Files\Internet Download Manager\IDMan.exe"):
            if Path(c).exists():
                idm_exe = c
                break
    d["idm"] = {"available": bool(idm_exe) and CFG["idm"].get("enabled", True), "exe": idm_exe}

    # BitComet：先看配置，再看卸载注册表，最后扫常见安装目录
    bitcomet_exe = (CFG["bitcomet"].get("exe") or "").strip()
    if not bitcomet_exe:
        for vals in _registry_lookup(["BitComet"]):
            icon = (vals.get("DisplayIcon") or "").strip().strip('"')
            loc = (vals.get("InstallLocation") or "").strip()
            if icon.lower().endswith(".exe") and Path(icon).exists():
                bitcomet_exe = icon
            elif loc:
                cand = Path(loc) / "BitComet.exe"
                if cand.exists():
                    bitcomet_exe = str(cand)
            if bitcomet_exe:
                break
    if not bitcomet_exe:
        for c in (r"C:\Program Files\BitComet\BitComet.exe",
                  r"C:\Program Files (x86)\BitComet\BitComet.exe"):
            if Path(c).exists():
                bitcomet_exe = c
                break
    d["bitcomet"] = {
        "available": bool(bitcomet_exe and Path(bitcomet_exe).exists()) and CFG["bitcomet"].get("enabled", True),
        "exe": bitcomet_exe,
    }

    d["aria2"] = {
        "available": bool(aria["enabled"] and CFG["aria2"].get("enabled", True)),
        "url": f"http://127.0.0.1:{aria['port']}/jsonrpc",
        "has_secret": bool(aria["secret"]),
        "dir": aria["dir"],
        "conf": aria["conf"],
    }

    ytdlp = _which("yt-dlp", "yt-dlp.exe")
    if not ytdlp:
        mdm_tools = appdata_local().parent / "Roaming" / "misterdownloadmanager" / "tools"
        for f in (list(mdm_tools.rglob("yt-dlp.exe")) if mdm_tools.exists() else [])[:1]:
            ytdlp = str(f)
    d["ytdlp"] = {"available": bool(ytdlp), "exe": ytdlp}

    ff = (CFG["video"].get("ffmpeg") or "").strip() or _which("ffmpeg", "ffmpeg.exe")
    if not ff:
        guess = Path(r"C:\Users") / os.environ.get("USERNAME", "") / "tools" / "ffmpeg" / "bin" / "ffmpeg.exe"
        if guess.exists():
            ff = str(guess)
    d["ffmpeg"] = {"available": bool(ff), "exe": ff}

    players = {}
    for key, names in (
        ("vlc", ("vlc", "vlc.exe")),
        ("mpv", ("mpv", "mpv.exe")),
        ("potplayer", ("potplayermini64", "potplayermini", "potplayer")),
    ):
        p = _which(*names)
        players[key] = p
    # PotPlayer 常见官方安装目录（DAUM 子目录）不在 PATH 里
    for vals in _registry_lookup(["PotPlayer"]):
        icon = (vals.get("DisplayIcon") or "").strip().strip('"')
        loc = (vals.get("InstallLocation") or "").strip()
        if icon.lower().endswith(".exe") and Path(icon).exists():
            players["potplayer"] = players["potplayer"] or icon
        elif loc:
            for name in ("PotPlayerMini64.exe", "PotPlayerMini.exe"):
                cand = Path(loc) / name
                if cand.exists():
                    players["potplayer"] = players["potplayer"] or str(cand)
                    break
    for c in (r"C:\Program Files\VideoLAN\VLC\vlc.exe",
              r"C:\Program Files\mpv\mpv.exe",
              str(appdata_local() / "mpv" / "mpv.exe"),
              r"C:\Program Files\PotPlayer\potplayermini64.exe",
              r"C:\Program Files (x86)\PotPlayer\PotPlayerMini64.exe",
              r"C:\Program Files\DAUM\PotPlayer\PotPlayerMini64.exe",
              r"C:\Program Files (x86)\DAUM\PotPlayer\PotPlayerMini64.exe"):
        if Path(c).exists():
            low = c.lower()
            if "vlc" in low:
                players["vlc"] = players["vlc"] or c
            elif "mpv" in low:
                players["mpv"] = players["mpv"] or c
            else:
                players["potplayer"] = players["potplayer"] or c
    players = {k: v for k, v in players.items() if v}
    d["player"] = {"available": bool(players), "players": players}

    d["download_dir"] = download_dir()
    _DLG.clear()
    _DLG.update(d)
    return d


# --------------------------------------------------------------------------
# 任务表
# --------------------------------------------------------------------------

JOBS: dict[str, dict] = {}
JOBS_ORDER: list[str] = []
JOBS_LOCK = threading.Lock()


def job_new(kind: str, label: str, target: str) -> dict:
    jid = secrets.token_hex(6)
    job = {
        "id": jid,
        "kind": kind,
        "label": label[:120],
        "target": target,
        "state": "running",
        "started": time.time(),
        "updated": time.time(),
        "percent": None,
        "speed": None,
        "eta": None,
        "total": None,
        "done": None,
        "message": "已启动",
        "path": "",
    }
    with JOBS_LOCK:
        JOBS[jid] = job
        JOBS_ORDER.append(jid)
        while len(JOBS_ORDER) > 60:
            JOBS.pop(JOBS_ORDER.pop(0), None)
    return job


def job_update(jid: str, **kw) -> None:
    with JOBS_LOCK:
        j = JOBS.get(jid)
        if not j:
            return
        j.update(kw)
        j["updated"] = time.time()


def jobs_snapshot() -> list[dict]:
    out = []
    with JOBS_LOCK:
        for jid in reversed(JOBS_ORDER):
            j = JOBS.get(jid)
            if j:
                out.append({k: v for k, v in j.items() if k != "target"})
    return out


def _fmt_bytes(n) -> str:
    try:
        n = float(n)
    except (TypeError, ValueError):
        return ""
    for unit in ("B", "KiB", "MiB", "GiB", "TiB"):
        if n < 1024:
            return f"{n:.1f} {unit}"
        n /= 1024
    return f"{n:.1f} PiB"


# --------------------------------------------------------------------------
# aria2 JSON-RPC
# --------------------------------------------------------------------------

def aria2_call(method: str, params: list) -> dict:
    info = discover()["aria2"]
    if not info["available"]:
        raise RuntimeError("aria2 RPC 未启用（检查 aria2.conf 的 enable-rpc）")
    aria = read_aria2_conf()
    args = []
    if aria["secret"]:
        args.append(f"token:{aria['secret']}")
    args.extend(params)
    body = json.dumps({"jsonrpc": "2.0", "id": "edgedlpc", "method": f"aria2.{method}", "params": args}).encode()
    req = Request(info["url"], data=body, headers={"Content-Type": "application/json"}, method="POST")
    with urlopen(req, timeout=8) as r:
        data = json.loads(r.read().decode("utf-8", "replace"))
    if "error" in data:
        raise RuntimeError(f"aria2: {data['error'].get('message', data['error'])}")
    return data.get("result")


def aria2_add(url: str, filename: str, referer: str, outdir: str) -> str:
    opts = {"split": str(CFG["aria2"].get("split", 8)),
            "max-connection-per-server": str(CFG["aria2"].get("max_connection_per_server", 8))}
    if filename:
        opts["out"] = filename
    if outdir:
        opts["dir"] = outdir
    if referer:
        opts["referer"] = referer
    gid = aria2_call("addUri", [[url], opts])
    log(f"aria2 已接收任务 gid={gid} file={filename or '自动命名'}")
    return str(gid)


def aria2_tasks() -> list[dict]:
    keys = ["gid", "status", "totalLength", "completedLength", "downloadSpeed", "fileName", "dir", "following"]
    out = []
    try:
        for m in ("tellActive", "tellWaiting"):
            for t in aria2_call(m, [keys]) or []:
                total = t.get("totalLength") or "0"
                done = t.get("completedLength") or "0"
                pct = None
                try:
                    if int(total) > 0:
                        pct = round(int(done) * 100.0 / int(total), 1)
                except ValueError:
                    pct = None
                out.append({
                    "kind": "aria2",
                    "label": t.get("fileName") or t.get("gid"),
                    "state": {"active": "downloading", "waiting": "queued", "error": "error",
                              "paused": "paused", "complete": "done", "removed": "done"}.get(t.get("status"), t.get("status")),
                    "percent": pct,
                    "speed": int(t.get("downloadSpeed") or 0),
                    "done": int(done or 0),
                    "total": int(total or 0),
                    "message": _fmt_bytes(t.get("downloadSpeed")) + "/s" if t.get("downloadSpeed") != "0" else "等待中",
                    "path": t.get("dir") or "",
                })
    except Exception as e:
        log(f"aria2 任务查询失败: {e}")
    return out


# --------------------------------------------------------------------------
# MDM / IDM / yt-dlp 执行器
# --------------------------------------------------------------------------

def _popen(args: list, cwd: str = ""):
    return subprocess.Popen(
        args,
        cwd=cwd or None,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        encoding="utf-8",
        errors="replace",
        creationflags=CREATE_NO_WINDOW,
    )


def _ensure_dir(p: str) -> str:
    d = os.path.expandvars(os.path.expanduser(p or "")) or download_dir()
    Path(d).mkdir(parents=True, exist_ok=True)
    return d


def _safe(name: str, fallback: str) -> str:
    n = re.sub(r'[\\/:*?"<>|\x00-\x1f]', "_", (name or "").strip()).strip(".")
    n = re.sub(r"\s+", " ", n)[:120]
    return n or fallback


def run_hidden_process(job_id: str, args: list, parse=None, retry_args: list | None = None) -> None:
    """后台跑一个进程，持续把输出喂给 parse 更新任务状态。

    某些站点用 --cookies-from-browser 会因为 Edge 正在运行而读不到 Cookie DB。
    当首轮只因 Cookie 失败时，自动用 retry_args（通常是不带 Cookie 的同一命令）
    再跑一次，避免整个视频任务直接失败。
    """
    def run_once(cmd: list) -> tuple[int, list[str]]:
        p = _popen(cmd)
        tail: list[str] = []
        for line in p.stdout or []:
            line = line.rstrip("\r\n")
            if not line:
                continue
            tail.append(line)
            if len(tail) > 40:
                tail.pop(0)
            if parse:
                try:
                    parse(job_id, line)
                except Exception:
                    pass
        try:
            code = p.wait(timeout=30)
        except Exception:
            p.kill()
            raise
        return code, tail

    def worker():
        try:
            try:
                code, tail = run_once(args)
            except FileNotFoundError as e:
                job_update(job_id, state="error", message=f"找不到程序: {e.filename or e}")
                return
            except Exception as e:
                job_update(job_id, state="error", message=f"启动失败: {e}")
                return

            if code != 0 and retry_args:
                blob = "\n".join(tail).lower()
                cookie_failed = ("cookie" in blob and
                                 ("could not copy" in blob or "cookie database" in blob or "cookies" in blob))
                if cookie_failed:
                    job_update(job_id, state="downloading", percent=None, speed=None, eta=None,
                               message="浏览器 Cookie 读取失败，改用无 Cookie 重试")
                    log(f"[job {job_id}] Cookie 读取失败，无 Cookie 重试")
                    try:
                        code, tail = run_once(retry_args)
                    except Exception as e:
                        job_update(job_id, state="error", message=f"无 Cookie 重试失败: {e}")
                        return

            if code == 0:
                with JOBS_LOCK:
                    j = dict(JOBS.get(job_id) or {})
                job_update(job_id, state="done", message=j.get("path") or "完成",
                           percent=100 if j.get("percent") is None else j.get("percent"))
            else:
                err = next((l for l in reversed(tail) if "ERROR" in l.upper()), tail[-1] if tail else f"退出码 {code}")
                job_update(job_id, state="error", message=err[:200])
            log(f"[job {job_id}] 结束 code={code}")
        except Exception as e:
            job_update(job_id, state="error", message=f"任务异常: {e}")

    threading.Thread(target=worker, daemon=True).start()


def yt_dlp_parse(job_id: str, line: str) -> None:
    upd = {}
    m = re.search(r"\[download\]\s+([0-9.]+)%", line)
    if m:
        upd["percent"] = float(m.group(1))
    m = re.search(r"\[download\][^\n]*?at\s+([\d.]+[KMG]?i?B/s)", line)
    if m:
        upd["message"] = m.group(0).replace("[download]", "").strip()[:80]
    m = re.search(r"eta\s+([\d:]+)", line)
    if m:
        upd["eta"] = m.group(1)
    m = re.search(r'Merging formats into "([^"]+)"', line)
    if m:
        upd["path"] = m.group(1)
    m = re.search(r"^\[download\] Destination:\s*(.+)$", line)
    if m and not upd.get("path"):
        upd["path"] = m.group(1).strip()
    m = re.search(r"^\[download\] *\S+ .*has already been downloaded", line)
    if m:
        upd["message"] = "文件已存在，跳过"
    if line.startswith("ERROR:"):
        upd["message"] = line[:200]
        upd["state"] = "error"
    if upd:
        job_update(job_id, **upd)


def mdm_json_parse(job_id: str, line: str) -> None:
    """解析 misterdownloadmanager-cli --json 的逐行对象。

    实测字段：
      {"event":"progress","downloaded":85997,"size":629738,"speed":69828,
       "connections":1,"segments":8}
      {"event":"done","path":"D:\\...\\a.tgz","seconds":5.0,"size":629738}
      {"error":"..."}
    """
    s = line.strip()
    if not (s.startswith("{") and s.endswith("}")):
        return
    try:
        obj = json.loads(s)
    except Exception:
        return

    upd: dict = {}
    ev = str(obj.get("event") or obj.get("type") or obj.get("state") or "").lower()

    done = obj.get("downloaded")
    total = obj.get("size")
    try:
        if done is not None:
            upd["done"] = int(float(done))
        if total:
            upd["total"] = int(float(total))
    except (TypeError, ValueError):
        pass
    if "done" in upd and upd.get("total"):
        upd["percent"] = round(upd["done"] * 100.0 / upd["total"], 1)

    speed = obj.get("speed")
    try:
        if speed is not None:
            upd["speed"] = int(float(speed))
    except (TypeError, ValueError):
        pass

    if obj.get("path"):
        upd["path"] = str(obj["path"])
    if obj.get("error"):
        upd["message"] = str(obj["error"])[:200]
        upd["state"] = "error"

    if ev in ("done", "complete", "completed", "finished"):
        upd["state"] = "done"
        upd["percent"] = 100
        upd["message"] = "完成 · " + _fmt_bytes(obj.get("size") or upd.get("total") or 0)
    elif ev in ("paused", "stopped", "cancelled", "canceled"):
        upd["state"] = "paused"
        upd["message"] = "已暂停"
    elif ev == "progress":
        upd["state"] = "downloading"
        if "percent" in upd:
            upd["message"] = f"{upd['percent']}% · {_fmt_bytes(upd.get('speed') or 0)}/s · 共 {_fmt_bytes(upd.get('total') or 0)}"
        else:
            upd["message"] = f"连接中… · {_fmt_bytes(upd.get('speed') or 0)}/s"
    elif ev in ("error", "failed"):
        upd["state"] = "error"

    if upd:
        job_update(job_id, **upd)


def _is_loopback_url(url: str) -> bool:
    try:
        host = (urlparse(url).hostname or "").strip().lower()
        return host in ("localhost", "127.0.0.1", "::1") or host.endswith(".localhost")
    except Exception:
        return False


def yt_dlp_args(url: str, title: str, quality: str, outdir: str, use_cookies: bool = True) -> list:
    d = discover()
    exe = d["ytdlp"]["exe"] or "yt-dlp"
    q = (quality or CFG["video"].get("quality") or "best").lower()
    args = [exe]
    if q == "audio":
        args += ["-f", "bestaudio/ba", "-x", "--audio-format", "mp3", "--audio-quality", "0"]
    elif q in ("best", "", "b"):
        args += ["-f", "bv*+ba/b"]
    elif re.fullmatch(r"\d{3,4}", q):
        args += ["-f", f"bv*[height<={q}]+ba/b[height<={q}]/bv*[height<={q}]/b"]
    else:
        args += ["-f", q]
    ff = d["ffmpeg"]["exe"]
    if ff:
        args += ["--ffmpeg-location", str(Path(ff).parent)]
    args += ["--paths", outdir, "-o", "%(title).80B.%(ext)s", "--newline", "--no-color"]
    cfb = (CFG["video"].get("cookies_from_browser") or "").strip()
    if cfb and use_cookies and not _is_loopback_url(url):
        args += ["--cookies-from-browser", cfb]
    if re.search(r"(bilibili|youtube|twitter|x\.com|tiktok|instagram)", urlparse(url).hostname or "", re.I):
        args += ["--referer", url]
    for a in CFG["video"].get("extra_args") or []:
        if a:
            args.append(a)
    args.append(url)
    return args


def mdm_video_args(url: str, outdir: str, quality: str) -> list:
    cli = discover()["mdm"]["cli"]
    q = (quality or "").lower()
    if q == "audio":
        fmt = "mp3:0"
    elif q in ("best", "", "b"):
        fmt = "b"
    else:
        fmt = f"b[height<={q}]" if re.fullmatch(r"\d{3,4}", q) else "b"
    return [cli, "video-get", url, "-o", outdir, "-f", fmt]


def mdm_app_args(url: str, filename: str, outdir: str) -> list:
    """MDM 兼容 IDM 的命令行开关。"""
    args = [discover()["mdm"]["exe"], "/d", url]
    if outdir:
        args += ["/p", outdir]
    if filename:
        args += ["/f", filename]
    args += ["/n"]
    return args


def idm_args(url: str, filename: str, outdir: str) -> list:
    args = [discover()["idm"]["exe"], "/d", url]
    if outdir:
        args += ["/p", outdir]
    if filename:
        args += ["/f", filename]
    args += ["/n"]
    return args


def bitcomet_args(url: str, outdir: str, referer: str = "") -> list:
    """BitComet 2.x 的命令行：--url / 本地 .torrent + --output。

    旧写法 "/url" 只是把 BitComet 拉起来，不会静默加任务，实测任务列表为空。
    """
    exe = discover()["bitcomet"]["exe"]
    if url.lower().startswith("magnet:"):
        return [exe, "--url", url, "--silent"]
    # HTTP 的 .torrent 先取回本地，再按“打开种子”的方式添加，避免被当成普通
    # HTTP 文件任务；只有确实是种子时才走这条路径。
    if re.search(r"\.torrent(?:[?#]|$)", url, re.I):
        try:
            req = Request(url, headers={"User-Agent": "Mozilla/5.0 EdgeDL-PC"})
            if referer:
                req.add_header("Referer", referer)
            data = urlopen(req, timeout=15).read()
            if 0 < len(data) <= 32 * 1024 * 1024 and data[:1] == b"d" and b"4:info" in data:
                fd, p = tempfile.mkstemp(prefix="edgedl-", suffix=".torrent")
                os.close(fd)
                Path(p).write_bytes(data)
                return [exe, p, "--output", outdir, "--silent"]
        except Exception as e:
            log(f"BitComet 下载种子失败，回退 --url: {e}")
    return [exe, "--url", url, "--silent"]


def spawn_gui(args: list) -> str:
    try:
        flags = 0
        if IS_WIN:
            flags = subprocess.DETACHED_PROCESS | subprocess.CREATE_NEW_PROCESS_GROUP
        subprocess.Popen(args, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                         stderr=subprocess.DEVNULL, creationflags=flags)
        return ""
    except Exception as e:
        return str(e)


# --------------------------------------------------------------------------
# 动作分发
# --------------------------------------------------------------------------

def do_download(body: dict) -> dict:
    url = (body.get("url") or "").strip()
    if not re.match(r"^(?:https?://|magnet:\?)", url, re.I):
        raise ValueError("只支持 http/https 直链或 magnet 磁力链接")
    backend = (body.get("backend") or "").lower()
    filename = _safe(body.get("filename", ""), "")
    referer = (body.get("referer") or body.get("pageUrl") or "").strip()
    outdir = _ensure_dir(body.get("dir") or "")
    label = filename or (urlparse(url).path.rsplit("/", 1)[-1] or url)[:60]

    if backend == "aria2":
        gid = aria2_add(url, filename, referer, outdir)
        return {"ok": True, "backend": "aria2", "message": "已交给 aria2", "gid": gid}

    if backend in ("mdm", "mdm-cli", "mdm_app"):
        d = discover()
        if not d["mdm"]["available"]:
            raise RuntimeError("未找到 Mister Download Manager")
        headless = body.get("headless") or backend == "mdm-cli"
        if not headless and d["mdm"]["app_handoff"]:
            err = spawn_gui(mdm_app_args(url, filename, outdir))
            if err:
                raise RuntimeError(f"MDM 启动失败: {err}")
            return {"ok": True, "backend": "mdm", "message": "已交给 MDM（窗口模式）"}
        if not d["mdm"]["cli"]:
            raise RuntimeError("未找到 misterdownloadmanager-cli.exe，无法静默下载")
        j = job_new("mdm-cli", label, url)
        out = os.path.join(outdir, filename) if filename else outdir
        run_hidden_process(j["id"], [d["mdm"]["cli"], "get", url, "-o", out,
                                    "-c", str(int(body.get("connections") or 16)), "--json"],
                           parse=mdm_json_parse)
        return {"ok": True, "backend": "mdm-cli", "job": j["id"],
                "message": "已交给 MDM CLI（" + str(body.get("connections") or 16) + " 线程）"}

    if backend == "idm":
        d = discover()
        if not d["idm"]["available"]:
            raise RuntimeError("未找到 IDM（IDMan.exe）")
        err = spawn_gui(idm_args(url, filename, outdir))
        if err:
            raise RuntimeError(f"IDM 启动失败: {err}")
        return {"ok": True, "backend": "idm", "message": "已交给 IDM"}

    if backend == "bitcomet":
        d = discover()
        if not d["bitcomet"]["available"]:
            raise RuntimeError("未找到 BitComet（BitComet.exe）")
        err = spawn_gui(bitcomet_args(url, outdir, referer))
        if err:
            raise RuntimeError(f"BitComet 启动失败: {err}")
        return {"ok": True, "backend": "bitcomet", "message": "已交给 BitComet"}

    if backend == "browser":
        return {"ok": True, "backend": "browser", "message": "请用浏览器原生下载", "url": url}

    if backend == "copy":
        ok = set_clipboard(url)
        return {"ok": bool(ok), "backend": "copy", "message": "已复制到剪贴板" if ok else "复制失败"}

    raise ValueError(f"未知下载后端: {backend}")


def do_video(body: dict) -> dict:
    """页面级视频：优先 yt-dlp（可带浏览器 Cookie），否则退回 MDM CLI。"""
    page = (body.get("url") or "").strip()
    if not re.match(r"^https?://", page, re.I):
        raise ValueError("请提供有效的页面地址")
    d = discover()
    outdir = _ensure_dir(body.get("dir") or "")
    quality = (body.get("quality") or CFG["video"].get("quality") or "best")
    title = _safe(body.get("title", ""), "video")
    engine = (body.get("engine") or CFG["video"].get("engine") or "auto").lower()

    if engine in ("auto", "ytdlp") and d["ytdlp"]["available"]:
        j = job_new("yt-dlp", title, page)
        cfb = (CFG["video"].get("cookies_from_browser") or "").strip()
        args = yt_dlp_args(page, title, quality, outdir, use_cookies=bool(cfb))
        retry = yt_dlp_args(page, title, quality, outdir, use_cookies=False) if cfb and not _is_loopback_url(page) else None
        run_hidden_process(j["id"], args, parse=yt_dlp_parse, retry_args=retry)
        return {"ok": True, "backend": "yt-dlp", "job": j["id"], "message": f"yt-dlp 开始解析（{quality}）"}

    if engine in ("auto", "mdm") and d["mdm"]["cli"]:
        j = job_new("mdm-video", title, page)
        run_hidden_process(j["id"], mdm_video_args(page, outdir, quality), parse=yt_dlp_parse)
        return {"ok": True, "backend": "mdm-video", "job": j["id"], "message": "已交给 MDM 的视频解析"}

    if engine == "mdm" and d["mdm"]["available"]:
        err = spawn_gui(mdm_app_args(page, "", ""))
        return {"ok": not err, "backend": "mdm", "message": err or "已在 MDM 窗口中打开"}

    raise RuntimeError("没有可用的视频解析引擎（yt-dlp 或 MDM CLI）")


def do_play(body: dict) -> dict:
    url = (body.get("url") or "").strip()
    if not re.match(r"^https?://", url, re.I):
        raise ValueError("媒体地址无效")
    d = discover()
    players = d["player"]["players"]
    if not players:
        raise RuntimeError("本机没有检测到 VLC / mpv / PotPlayer，已改为复制链接")
    want = (body.get("player") or CFG["player"].get("preferred") or "").lower()
    order = ([want] if want else []) + [k for k in ("mpv", "vlc", "potplayer") if k != want]
    exe = next((players[k] for k in order if k in players), "")
    if not exe:
        raise RuntimeError("未找到可用播放器")
    args = [exe]
    if exe.lower().endswith("vlc.exe"):
        args.append("--http-referrer=" + (body.get("referer") or body.get("pageUrl") or ""))
        args.append("--sub-title=" + (body.get("title") or ""))
    elif "mpv" in Path(exe).name.lower():
        ref = body.get("referer") or body.get("pageUrl") or ""
        if ref:
            args += [f"--http-header-fields=Referer: {ref}"]
        args.append(f"--force-media-title={body.get('title') or 'EdgeDL'}")
    args.append(url)
    err = spawn_gui(args)
    if err:
        raise RuntimeError(f"播放器启动失败: {err}")
    return {"ok": True, "backend": Path(exe).name, "message": f"已用 {Path(exe).name} 打开"}


def set_clipboard(text: str) -> bool:
    if not text:
        return False
    try:
        if IS_WIN:
            cmd = f"Set-Clipboard -Value ([Text.Encoding]::Unicode.GetString([Convert]::FromBase64String('{base64.b64encode(text.encode('utf-16-le')).decode()}')))"
            enc = base64.b64encode(cmd.encode("utf-16-le")).decode()
            r = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-EncodedCommand", enc],
                               creationflags=CREATE_NO_WINDOW, capture_output=True, timeout=10)
            return r.returncode == 0
        return False
    except Exception as e:
        log(f"剪贴板写入失败: {e}")
        return False


def do_jobs() -> dict:
    tasks = []
    if CFG["aria2"].get("enabled", True) and discover()["aria2"]["available"]:
        tasks = aria2_tasks()
    return {"ok": True, "aria2": tasks, "local": jobs_snapshot(),
            "download_dir": download_dir()}


# --------------------------------------------------------------------------
# HTTP 服务
# --------------------------------------------------------------------------

ROUTES = {
    "/download": do_download,
    "/video": do_video,
    "/play": do_play,
    "/jobs": lambda b: do_jobs(),
    "/selftest": lambda b: discover(force=True),
}

# ---- 配对码：兜底处理扩展 Origin 形式不固定导致握手被拒的情况 ----
PAIRING_FILE = CONFIG_DIR / "pairing-code.txt"
TRUSTED_ORIGINS: set[str] = set()
TRUSTED_FILE = CONFIG_DIR / "trusted-origins.txt"


def load_trusted() -> None:
    try:
        if TRUSTED_FILE.exists():
            for x in TRUSTED_FILE.read_text(encoding="utf-8").splitlines():
                if x.strip():
                    TRUSTED_ORIGINS.add(x.strip())
    except Exception as e:
        log(f"已信任来源读取失败: {e}")


def persist_trusted() -> None:
    try:
        CONFIG_DIR.mkdir(parents=True, exist_ok=True)
        TRUSTED_FILE.write_text("\n".join(sorted(TRUSTED_ORIGINS)) + "\n", encoding="utf-8")
    except Exception as e:
        log(f"已信任来源写入失败: {e}")


load_trusted()
PAIR_LOCK = threading.Lock()
PAIR_ATTEMPTS: dict[str, list] = {}   # origin -> [失败时间戳]
PAIR_MAX_FAIL = 6
PAIR_WINDOW = 300


def new_pairing_code() -> str:
    code = "".join(secrets.choice("23456789ABCDEFGHJKLMNPQRSTUVWXYZ") for _ in range(6))
    try:
        CONFIG_DIR.mkdir(parents=True, exist_ok=True)
        PAIRING_FILE.write_text(f"{code}\n生成时间: {datetime.now():%Y-%m-%d %H:%M:%S}\n"
                                f"用法: 在浏览器油猴菜单里选「输入配对码」并填入这 6 位。\n", encoding="utf-8")
    except Exception as e:
        log(f"配对码写入失败: {e}")
    log(f"本次配对码: {code}（已写入 {PAIRING_FILE}）")
    return code


def try_pair(origin: str, code: str) -> bool:
    # 没有 Origin 的请求不该走配对（它本来就被当作本机调用直接放行），
    # 更不能把空来源写成"信任一切站点"。
    if not origin or not origin.startswith(("http://", "https://", "chrome-extension://",
                                           "moz-extension://", "ms-browser-extension://",
                                           "edge-extension://", "extension://",
                                           "safari-web-extension://")):
        log(f"拒绝配对请求，来源异常: {origin or '(空)'}")
        return False
    with PAIR_LOCK:
        hist = [t for t in PAIR_ATTEMPTS.get(origin, []) if time.time() - t < PAIR_WINDOW]
        if len(hist) >= PAIR_MAX_FAIL:
            log(f"来源 {origin} 配对失败次数过多，暂时拒绝")
            return False
        hist.append(time.time())
        PAIR_ATTEMPTS[origin] = hist
    try:
        expected = PAIRING_FILE.read_text(encoding="utf-8").splitlines()[0].strip().upper()
    except Exception:
        expected = ""
    if expected and (code or "").strip().upper() == expected:
        with PAIR_LOCK:
            TRUSTED_ORIGINS.add(origin)
            PAIR_ATTEMPTS.pop(origin, None)
            PAIRING_FILE.unlink(missing_ok=True)   # 一次性：用过即废
        persist_trusted()
        log(f"配对成功，已信任来源: {origin}")
        return True
    log(f"配对失败，来源 {origin} 提交了错误配对码")
    return False


def _note_origin_seen(origin: str) -> None:
    """把首次遇到的来源记录下来，方便用户写进 allow_origins。"""
    if not origin:
        return
    cfgd = CONFIG_DIR / "seen-origins.txt"
    try:
        seen = set()
        if cfgd.exists():
            seen = set(x.strip() for x in cfgd.read_text(encoding="utf-8").splitlines() if x.strip())
        if origin not in seen:
            seen.add(origin)
            cfgd.write_text("\n".join(sorted(seen)) + "\n", encoding="utf-8")
            log(f"记录新来源: {origin}")
    except Exception:
        pass


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version = f"{APP_NAME}-helper/{VERSION}"

    def log_message(self, fmt, *a):  # 静音默认 access log
        pass

    # ---- CORS & 鉴权 ----
    def _origin_allowed(self) -> bool:
        o = self.headers.get("Origin") or ""
        if not o:
            return True  # 本机命令行 / 非浏览器调用
        if self._authed():
            # 已持有令牌就等同于已配对：脚本升级/扩展 ID 变化后 Origin 形式可能变，
            # 不该因此把整套后端清单一起锁死（令牌才是真正的凭证）。
            return True
        with PAIR_LOCK:
            if o in TRUSTED_ORIGINS or "*" in TRUSTED_ORIGINS:
                return True
        if not CFG.get("allow_extension_origins", True):
            return False
        # 各家扩展源不统一：chrome-extension:// / moz-extension:// / ms-browser-extension://
        # / extension://（新版 Edge 及部分内核会省略前缀）/ safari-web-extension://
        if re.match(r"^(?:[a-z][a-z0-9-]*-)?extension://[a-z0-9.-]{16,64}$", o, re.I):
            return True
        return o in (CFG.get("allow_origins") or [])

    def _authed(self) -> bool:
        return (self.headers.get("X-EdgeDL-Token") or "") == CFG.get("token", "")

    def _cors(self, origin: str) -> None:
        self.send_header("Access-Control-Allow-Origin", origin or "*")
        self.send_header("Access-Control-Allow-Headers",
                         "Content-Type, X-EdgeDL-Token, Access-Control-Request-Private-Network")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        # Chrome/Edge 的 Private Network Access：https 页面访问 127.0.0.1 时，
        # 预检必须显式允许，否则请求会被浏览器直接掐掉（脚本只会看到“助手未响应”）。
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Vary", "Origin")
        # 新版 Edge/Chrome 的本地网络访问（Private Network Access）预检要求：
        # 不回这个头，浏览器会直接拦掉公网页面 → 127.0.0.1 的请求
        if self.headers.get("Access-Control-Request-Private-Network"):
            self.send_header("Access-Control-Allow-Private-Network", "true")

    def _json(self, code: int, obj: dict) -> None:
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self._cors(self.headers.get("Origin") or "")
        self.end_headers()
        try:
            self.wfile.write(raw)
        except Exception:
            pass

    def do_OPTIONS(self):
        # 预检不返回任何业务数据，一律放行并回 CORS/PNA 头；
        # 真正的保护在 do_GET/do_POST 的 origin + token 校验上。
        self.send_response(204)
        self._cors(self.headers.get("Origin") or "")
        self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/health":
            d = discover()
            base = {"ok": True, "name": APP_NAME, "version": VERSION, "pid": os.getpid()}
            if not self.headers.get("Origin"):
                # 只对本机进程（CLI / 另一个助手实例）暴露账户名，避免网页指纹识别
                base["user"] = current_user()
            if not self._origin_allowed():
                # 不向未授信来源泄露本机程序路径与后端清单
                base["restricted"] = True
                base["hint"] = "来源未授信，请完成握手或配对"
                return self._json(200, base)
            base.update({
                "backends": {
                    "mdm": d["mdm"]["available"], "idm": d["idm"]["available"],
                    "bitcomet": d["bitcomet"]["available"],
                    "aria2": d["aria2"]["available"], "ytdlp": d["ytdlp"]["available"],
                    "mdm_cli": bool(d["mdm"]["cli"]), "ffmpeg": d["ffmpeg"]["available"],
                    "player": list(d["player"]["players"].keys()),
                },
                "paths": {"mdm": d["mdm"]["exe"], "idm": d["idm"]["exe"],
                          "bitcomet": d["bitcomet"]["exe"],
                          "ytdlp": d["ytdlp"]["exe"], "download_dir": d["download_dir"]},
                "needs_token": True,
            })
            return self._json(200, base)
        if path == "/handshake":
            origin = self.headers.get("Origin") or ""
            if self._origin_allowed():
                return self._json(200, {"ok": True, "token": CFG["token"], "version": VERSION,
                                        "port": CFG["port"]})
            _note_origin_seen(origin)
            return self._json(403, {"ok": False, "pair_required": True,
                                    "error": f"来源不受信({origin or '未知'})，请用配对码完成配对"})
        if path in ("/jobs", "/selftest"):
            if not self._origin_allowed() or not self._authed():
                return self._json(401, {"ok": False, "error": "unauthorized"})
            return self._json(200, safe_route(path, {}) or {"ok": True})
        return self._json(404, {"ok": False, "error": "not found"})

    def do_POST(self):
        path = urlparse(self.path).path
        length = int(self.headers.get("Content-Length") or 0)
        if length > 1_000_000:
            return self._json(413, {"ok": False, "error": "请求体过大"})
        raw = self.rfile.read(length) if length else b"{}"
        try:
            body = json.loads(raw.decode("utf-8") or "{}")
        except Exception:
            body = {}

        # 配对接口必须在来源校验之前处理，否则未配对来源永远提交不了配对码（死锁）。
        # 安全性由一次性随机码保证：码只有本机用户能从文件/命令行读到。
        if path == "/pair":
            origin = self.headers.get("Origin") or ""
            if try_pair(origin, str(body.get("code") or "")):
                return self._json(200, {"ok": True, "token": CFG["token"], "version": VERSION})
            return self._json(403, {"ok": False, "error": "配对码不正确或已失效，请重新生成"})

        if not self._origin_allowed():
            return self._json(403, {"ok": False, "error": "origin not allowed"})
        if not self._authed():
            return self._json(401, {"ok": False, "error": "unauthorized，请先完成握手或配对"})
        if not isinstance(body, dict):
            return self._json(400, {"ok": False, "error": "JSON 格式错误"})
        if path not in ROUTES:
            return self._json(404, {"ok": False, "error": "not found"})
        try:
            result = safe_route(path, body)
            return self._json(200 if result.get("ok", True) else 500, result)
        except Exception as e:
            log(f"{path} 处理失败: {e}")
            return self._json(500, {"ok": False, "error": str(e)})


def safe_route(path: str, body: dict) -> dict:
    fn = ROUTES.get(path)
    if not fn:
        raise ValueError(f"未知路由 {path}")
    out = fn(body or {})
    if isinstance(out, dict):
        return out
    return {"ok": True, "data": out}


def port_in_use(host: str, port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.6)
        return s.connect_ex((host, port)) == 0


def current_user() -> str:
    """当前 Windows 账户名：/health 里带上它，多账户机器才分得清端口是谁的。"""
    return (os.environ.get("USERNAME") or os.environ.get("USER") or "").strip()


def pid_owner(pid: int) -> str:
    """查某个进程属于哪个 Windows 账户（只用于判断端口上是不是自己的助手）。"""
    if not pid:
        return ""
    try:
        import ctypes
        from ctypes import wintypes
        PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
        TOKEN_QUERY = 0x0008
        TokenUser = 1
        k32 = ctypes.WinDLL("kernel32", use_last_error=True)
        adv = ctypes.WinDLL("advapi32", use_last_error=True)
        h = k32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, int(pid))
        if not h:
            return ""
        tok = wintypes.HANDLE()
        try:
            if not adv.OpenProcessToken(h, TOKEN_QUERY, ctypes.byref(tok)):
                return ""
            size = wintypes.DWORD(0)
            adv.GetTokenInformation(tok, TokenUser, None, 0, ctypes.byref(size))
            if not size.value:
                return ""
            buf = ctypes.create_string_buffer(size.value)
            if not adv.GetTokenInformation(tok, TokenUser, buf, size, ctypes.byref(size)):
                return ""
            sid = ctypes.cast(buf, ctypes.POINTER(ctypes.c_void_p))[0]  # TOKEN_USER.Sid
            name = ctypes.create_unicode_buffer(256)
            dsize = wintypes.DWORD(256)
            domain = ctypes.create_unicode_buffer(256)
            dlen = wintypes.DWORD(256)
            use = ctypes.c_int(0)
            adv.LookupAccountSidW.argtypes = [
                wintypes.LPCWSTR, ctypes.c_void_p,
                wintypes.LPWSTR, ctypes.POINTER(wintypes.DWORD),
                wintypes.LPWSTR, ctypes.POINTER(wintypes.DWORD),
                ctypes.POINTER(ctypes.c_int),
            ]
            adv.LookupAccountSidW.restype = wintypes.BOOL
            ok = adv.LookupAccountSidW(None, ctypes.c_void_p(sid), name, ctypes.byref(dsize),
                                       domain, ctypes.byref(dlen), ctypes.byref(use))
            return name.value if ok else ""
        finally:
            if tok:
                k32.CloseHandle(tok)
            k32.CloseHandle(h)
    except Exception:
        return ""


def probe_helper(host: str, port: int) -> dict:
    """读同机另一个助手实例的 /health（不带 Origin，本机调用直接放行）。"""
    try:
        with urlopen(f"http://{host}:{port}/health", timeout=1.0) as r:
            return json.loads(r.read().decode("utf-8", "replace"))
    except Exception:
        return {}


def next_free_port(host: str, start: int, end: int):
    for p in range(start, end + 1):
        if not port_in_use(host, p):
            return p
    return None


def main() -> int:
    # pythonw（无控制台）下 sys.stdout/stderr 可能为 None，必须先兜底，
    # 否则静默启动与开机自启会直接崩溃。
    if sys.stdout is None:
        sys.stdout = open(os.devnull, "w", encoding="utf-8")
    if sys.stderr is None:
        sys.stderr = open(os.devnull, "w", encoding="utf-8")
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass

    if "--selftest" in sys.argv:
        print(json.dumps(discover(force=True), ensure_ascii=False, indent=2))
        return 0
    if "--show-token" in sys.argv:
        code = ""
        try:
            code = PAIRING_FILE.read_text(encoding="utf-8").splitlines()[0].strip()
        except Exception:
            code = new_pairing_code()
        print(f"地址: http://{CFG['host']}:{CFG['port']}")
        print(f"令牌: {CFG['token']}")
        print(f"配对码: {code}   （在浏览器油猴菜单「输入配对码」里填）")
        print(f"配置: {CONFIG_FILE}")
        print(f"日志: {LOG_FILE}")
        return 0
    if "--new-code" in sys.argv:
        print(f"新配对码: {new_pairing_code()}")
        return 0

    host, port = CFG.get("host", "127.0.0.1"), int(CFG.get("port", 47631))
    if port_in_use(host, port):
        other = probe_helper(host, port)
        other_user = str(other.get("user") or "").strip() or pid_owner(int(other.get("pid") or 0)).strip()
        me = current_user().strip()
        if (not me) or (other_user and other_user.lower() == me.lower()):
            # 判断不了账户时按「本账户已在运行」处理，宁可不启动也不要挤占端口/起重复进程
            log(f"助手已在 {host}:{port} 运行（账户 {other_user or me or '未知'}），本次退出")
            print(json.dumps({"ok": True, "port": port, "already_running": True,
                              "user": other_user or me}, ensure_ascii=False))
            return 0
        if not other_user:
            # 旧版助手没上报账户名，进程信息也读不到，不能贸然挤占端口
            log(f"端口 {host}:{port} 已被另一个助手进程占用（账户未知）。"
                f"若是别的 Windows 账户的助手，请在本账户 config.json 里改 port 后再启动。")
            print(f"端口 {host}:{port} 已被占用（来源账户未知）", file=sys.stderr)
            return 1
        new_port = next_free_port(host, port + 1, port + 30)
        if not new_port:
            log(f"端口 {host}:{port} 属于另一个 Windows 账户 {other_user}，"
                f"且 {port + 1}-{port + 30} 没有空闲端口，本次退出")
            print(f"端口 {host}:{port} 属于账户 {other_user}", file=sys.stderr)
            return 1
        CFG["port"] = new_port
        save_config(CFG)
        log(f"端口 {host}:{port} 属于另一个 Windows 账户 {other_user}，"
            f"本账户已自动改用 {host}:{new_port}（已写入 config.json）。"
            f"请在脚本菜单「设置助手地址」里填 http://{host}:{new_port}，再配对一次")
        port = new_port

    httpd = ThreadingHTTPServer((host, port), Handler)
    httpd.daemon_threads = True
    d = discover()
    code = new_pairing_code()
    log("=" * 62)
    log(f"{APP_NAME} 助手 v{VERSION} 监听 http://{host}:{port}")
    log(f"下载目录: {d['download_dir']}")
    log("后端: " + ", ".join(f"{k}={'✓' if v else '✗'}" for k, v in {
        "MDM": d["mdm"]["available"], "MDM-CLI": bool(d["mdm"]["cli"]), "IDM": d["idm"]["available"],
        "BitComet": d["bitcomet"]["available"],
        "aria2": d["aria2"]["available"], "yt-dlp": d["ytdlp"]["available"],
        "ffmpeg": d["ffmpeg"]["available"], "player": bool(d["player"]["available"])}.items()))
    log(f"配置/日志: {CONFIG_DIR}")
    log("=" * 62)
    print(json.dumps({"ok": True, "port": port, "token": CFG["token"]}, ensure_ascii=False))
    sys.stdout.flush()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        log("收到中断信号，正在退出")
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        log(f"致命错误: {exc}")
        raise
