' EdgeDL-PC 本地助手 —— 后台静默启动（不弹黑窗口）
' 双击即可运行；结束进程请在任务管理器里找 pythonw.exe，或运行「停止本地助手.bat」
Option Explicit
Dim fso, sh, dir, py, candidates, i, found
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
dir = fso.GetParentFolderName(WScript.ScriptFullName)

candidates = Array( _
  sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python315\pythonw.exe", _
  sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python312\pythonw.exe", _
  sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python311\pythonw.exe", _
  sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python313\pythonw.exe", _
  "C:\Program Files\Python315\pythonw.exe", _
  "C:\Program Files\Python312\pythonw.exe", _
  sh.ExpandEnvironmentStrings("%USERPROFILE%") & "\scoop\apps\python\current\pythonw.exe" _
)

found = ""
For i = 0 To UBound(candidates)
  If fso.FileExists(candidates(i)) Then found = candidates(i) : Exit For
Next

If found = "" Then
  ' 兜底：交给系统 PATH 里的 pythonw
  sh.CurrentDirectory = dir
  sh.Run "pythonw.exe """ & dir & "\edge-dl-pc-helper.py"" --quiet", 0, False
  WScript.Quit 0
End If

sh.CurrentDirectory = dir
sh.Run """" & found & """ """ & dir & "\edge-dl-pc-helper.py"" --quiet", 0, False
