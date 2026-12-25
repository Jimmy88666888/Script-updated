$ErrorActionPreference = 'Stop'
$p    = 'D:\script\Local\html5-video\html5-video-PC.user.js'
$mod  = 'D:\script\tmp\h5patch\iframe-bridge.js'
$arch = 'D:\script\Local\html5-video\archive\111.5.1.11.2.user.js'

# 1) 归档旧版
if (-not (Test-Path -LiteralPath $arch)) { Copy-Item -LiteralPath $p -Destination $arch }

$lines = [System.IO.File]::ReadAllLines($p, [System.Text.Encoding]::UTF8)
$out   = New-Object System.Collections.Generic.List[string]
$ver   = '111.5.1.12.0'
$seenCl = 0

$clNew = '// @changelog   2026-12-25 111.5.1.12.0 iframe 播放器补齐：顶层没有播放器时把视频快捷键转发进内层（空格/K/J/L/方向键/数字/D/F/C、X/Z/R/Q/P/I/M/H/W/G/缩放均可），并补上 gm-h5-init-MVframe / toggle-iframeWebFull / is-iframeWebFull / play-next 四条消息的顶层接收端 —— iframe 里也能 Shift+Enter 框架网页全屏、Enter 播放器全屏、Esc 退出、N 下一集'

foreach ($l in $lines) {
  if ($l -match '^// @version\s') { $out.Add("// @version      $ver"); continue }

  if ($l -match '^// @run-at') { $out.Add($l); $out.Add('// @all-frames  true'); continue }

  if ($l -match '^// @description ')  { $out.Add($l.TrimEnd() + '；iframe 内嵌播放器同样可用（顶层按键自动转发、框架网页全屏）'); continue }
  if ($l -match '^// @description:en ') { $out.Add($l.TrimEnd() + '; embedded iframe players: the top page hotkeys are forwarded into the frame and page fullscreen wraps the frame'); continue }
  if ($l -match '^// @description:fr ') { $out.Add($l.TrimEnd() + '; lecteurs en iframe : raccourcis de la page transmis dans le cadre et plein ecran qui encadre l''iframe'); continue }

  if ($l -match '^// 改动记录规则') { $out.Add($l); $out.Add($clNew); continue }

  if ($l -match '^// @changelog') {
    $seenCl++
    if ($seenCl -ge 5) { continue }          # 只保留最近 4 条旧记录 + 新记录 = 5 条
    $out.Add($l); continue
  }

  $out.Add($l)
}

$body = ($out -join "`n") + "`n`n" + [System.IO.File]::ReadAllText($mod, [System.Text.Encoding]::UTF8).TrimEnd() + "`n"
[System.IO.File]::WriteAllText($p, $body, (New-Object System.Text.UTF8Encoding($false)))

"行数: " + (($body -split "`n").Count)
"字节: " + ([System.IO.File]::ReadAllBytes($p).Length)
"版本行: " + (($body -split "`n") | Where-Object { $_ -match '^// @version' })
"changelog 条数: " + ([regex]::Matches($body, '(?m)^// @changelog').Count)
"all-frames: " + ([regex]::Matches($body, '(?m)^// @all-frames').Count)
node --check $p
if ($LASTEXITCODE -eq 0) { 'node --check OK' } else { 'node --check FAILED' }
