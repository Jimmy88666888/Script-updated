@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
title EdgeDL-PC 本地助手（前台运行）
cd /d "%~dp0"

set "PY="
where pythonw >nul 2>nul && for /f "delims=" %%i in ('where pythonw') do if not defined PY set "PY=%%i"
if not defined PY where python >nul 2>nul && for /f "delims=" %%i in ('where python') do if not defined PY set "PY=%%i"
if not defined PY if exist "%LocalAppData%\Programs\Python\Python315\pythonw.exe" set "PY=%LocalAppData%\Programs\Python\Python315\pythonw.exe"
if not defined PY if exist "%LocalAppData%\Programs\Python\Python312\pythonw.exe" set "PY=%LocalAppData%\Programs\Python\Python312\pythonw.exe"

if not defined PY (
  echo [错误] 没有检测到 Python。请先安装 Python 3，或执行：winget install Python.Python.3.12
  echo.
  pause
  exit /b 1
)

echo 使用解释器: !PY!
echo 正在启动 EdgeDL-PC 本地助手...
echo 关闭本窗口即可停止助手。
echo.
"!PY!" edge-dl-pc-helper.py
if errorlevel 1 (
  echo.
  echo [提示] 如果上面显示"另一个实例已在运行"，说明助手已经启动，无需重复打开。
  pause
)
endlocal
