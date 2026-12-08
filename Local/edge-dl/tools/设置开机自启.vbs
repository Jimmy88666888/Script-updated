' 设置 EdgeDL-PC 本地助手开机自启
' 做法：把 autostart-launcher.vbs 复制成固定路径启动器
'       %LOCALAPPDATA%\EdgeDL-PC\launcher.vbs，并让「启动」文件夹里的快捷方式
'       指向这个启动器。项目目录以后改名或搬家，自启都不会失效。
' 撤销：双击「取消开机自启.vbs」
Option Explicit
Dim fso, sh, dir, src, cfgDir, dst, hint, lnk, ts
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

dir = fso.GetParentFolderName(WScript.ScriptFullName)
src = dir & "\autostart-launcher.vbs"

If Not fso.FileExists(src) Then
  MsgBox "找不到同目录下的「autostart-launcher.vbs」，请把本文件与它放在同一个文件夹。", vbExclamation, "EdgeDL-PC"
  WScript.Quit 1
End If

cfgDir = sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\EdgeDL-PC"
If Not fso.FolderExists(cfgDir) Then fso.CreateFolder cfgDir

dst = cfgDir & "\launcher.vbs"
fso.CopyFile src, dst, True

' 顺手记下助手当前所在目录，启动器优先用它；万一这里过时，启动器会自己再搜
hint = cfgDir & "\helper-dir.txt"
Set ts = fso.CreateTextFile(hint, True)
ts.Write dir & vbCrLf
ts.Close

Set lnk = sh.CreateShortcut(sh.SpecialFolders("Startup") & "\EdgeDL-PC 本地助手.lnk")
lnk.TargetPath = "wscript.exe"
lnk.Arguments = """" & dst & """"
lnk.WorkingDirectory = cfgDir
lnk.Description = "EdgeDL-PC 下载接管本地助手（静默后台运行）"
lnk.Save

MsgBox "已设置开机自启。" & vbCrLf & vbCrLf & _
       "启动器（固定路径）：" & dst & vbCrLf & _
       "启动项：" & sh.SpecialFolders("Startup") & "\EdgeDL-PC 本地助手.lnk" & vbCrLf & _
       "助手目录：" & dir & vbCrLf & vbCrLf & _
       "项目目录以后改名或搬家，自启仍然可用（启动器会自动重新定位助手）。" & vbCrLf & _
       "要取消，双击「取消开机自启.vbs」。", vbInformation, "EdgeDL-PC"