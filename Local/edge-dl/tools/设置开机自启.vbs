' 设置 EdgeDL-PC 本地助手开机自启
' 双击运行即可；如需撤销，请运行「取消开机自启.vbs」
Option Explicit
Dim fso, sh, dir, startup, lnk, vbs
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

dir = fso.GetParentFolderName(WScript.ScriptFullName)
vbs = dir & "\静默后台启动.vbs"

If Not fso.FileExists(vbs) Then
  MsgBox "找不到同目录下的「静默后台启动.vbs」，请把本文件与它放在同一个文件夹。", vbExclamation, "EdgeDL-PC"
  WScript.Quit 1
End If

' 当前用户的「启动」文件夹
startup = sh.SpecialFolders("Startup")

Set lnk = sh.CreateShortcut(startup & "\EdgeDL-PC 本地助手.lnk")
lnk.TargetPath = "wscript.exe"
lnk.Arguments = """" & vbs & """"
lnk.WorkingDirectory = dir
lnk.Description = "EdgeDL-PC 下载接管本地助手（静默后台运行）"
lnk.Save

MsgBox "已设置开机自启。" & vbCrLf & vbCrLf & "位置：" & startup & "\EdgeDL-PC 本地助手.lnk" & vbCrLf & _
       "下次登录 Windows 时，助手会自动在后台运行。" & vbCrLf & _
       "要取消，双击「取消开机自启.vbs」。", vbInformation, "EdgeDL-PC"
