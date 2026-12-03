@echo off
chcp 65001 >nul
title 停止 EdgeDL-PC 本地助手
echo 正在查找并停止 EdgeDL-PC 助手进程...
powershell -NoProfile -Command "$n=0; Get-CimInstance Win32_Process | Where-Object { $_.Name -match '^(python|pythonw)\.exe$' -and $_.CommandLine -like '*edge-dl-pc-helper*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force; $n++; Write-Host ('  已停止 PID ' + $_.ProcessId) }; if ($n -eq 0) { Write-Host '  没有找到正在运行的助手进程。' }"
echo.
pause
