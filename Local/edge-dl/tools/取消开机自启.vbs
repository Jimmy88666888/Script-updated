' 取消 EdgeDL-PC 本地助手的开机自启
' 只删除本工具自己创建的那一个启动项，不动其他内容
' （%LOCALAPPDATA%\EdgeDL-PC 下的启动器留着不影响使用，下次设置会覆盖它）
Option Explicit
Dim fso, sh, lnk
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

lnk = sh.SpecialFolders("Startup") & "\EdgeDL-PC 本地助手.lnk"

If fso.FileExists(lnk) Then
  fso.DeleteFile lnk, True
  If fso.FileExists(lnk) Then
    MsgBox "删除失败，请手动检查：" & vbCrLf & lnk, vbExclamation, "EdgeDL-PC"
  Else
    MsgBox "已取消开机自启。" & vbCrLf & "助手仍在运行的话，可双击「停止本地助手.bat」结束它。", vbInformation, "EdgeDL-PC"
  End If
Else
  MsgBox "本来就没有设置开机自启，无需处理。", vbInformation, "EdgeDL-PC"
End If