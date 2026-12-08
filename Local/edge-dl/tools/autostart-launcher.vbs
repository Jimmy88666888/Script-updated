' EdgeDL-PC local helper - stable-path autostart launcher
' This file lives in a fixed location: %LOCALAPPDATA%\EdgeDL-PC\launcher.vbs
' The logon shortcut points here instead of into the userscript project folder,
' so renaming or moving that folder can no longer break autostart.
' It resolves where edge-dl-pc-helper.py currently lives, caches the answer in
' helper-dir.txt, and starts the helper silently. Nothing is shown on failure;
' diagnostics are appended to launcher.log next to this script.
Option Explicit

Const HELPER_NAME = "edge-dl-pc-helper.py"
Const MAX_DEPTH = 3          ' subfolder levels scanned under each search root

Dim fso, sh, baseDir, hintFile, logFile
Dim helperDir, cached, py

Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
baseDir = fso.GetParentFolderName(WScript.ScriptFullName)
hintFile = baseDir & "\helper-dir.txt"
logFile = baseDir & "\launcher.log"

helperDir = ""
cached = ReadHint()
If Len(cached) > 0 Then
  If HasHelper(cached) Then
    helperDir = cached
  Else
    WriteLog "cached path no longer valid, rescanning: " & cached
  End If
End If

If Len(helperDir) = 0 Then
  helperDir = ScanRoots()
  If Len(helperDir) > 0 Then WriteHint helperDir
End If

If Len(helperDir) = 0 Then
  WriteLog "helper not found under any search root; autostart skipped"
  WScript.Quit 0
End If

py = FindPython()
If Len(py) = 0 Then py = "pythonw.exe"

sh.CurrentDirectory = helperDir
sh.Run """" & py & """ """ & helperDir & "\" & HELPER_NAME & """ --quiet", 0, False
WriteLog "launched helper: dir=" & helperDir & " python=" & py
WScript.Quit 0

' ---------------------------------------------------------------- functions

Function HasHelper(d)
  HasHelper = False
  If Len(d) = 0 Then Exit Function
  If fso.FileExists(d & "\" & HELPER_NAME) Then HasHelper = True
End Function

Function ReadHint()
  Dim ts, t
  ReadHint = ""
  If Not fso.FileExists(hintFile) Then Exit Function
  On Error Resume Next
  Set ts = fso.OpenTextFile(hintFile, 1)
  If Err.Number = 0 Then
    t = ts.ReadAll
    ts.Close
  End If
  On Error GoTo 0
  t = Replace(Replace(Replace(t, vbCr, ""), vbLf, ""), vbTab, "")
  ReadHint = Trim(t)
End Function

Sub WriteHint(d)
  Dim ts
  On Error Resume Next
  Set ts = fso.CreateTextFile(hintFile, True)
  If Err.Number = 0 Then
    ts.Write d & vbCrLf
    ts.Close
  End If
  On Error GoTo 0
End Sub

Sub WriteLog(msg)
  Dim ts
  On Error Resume Next
  If fso.FileExists(logFile) Then
    If fso.GetFile(logFile).Size > 200000 Then fso.DeleteFile logFile, True
  End If
  Set ts = fso.OpenTextFile(logFile, 8, True)
  If Err.Number = 0 Then
    ts.WriteLine "[" & Now & "] " & msg
    ts.Close
  End If
  On Error GoTo 0
End Sub

' Search the helper in a few well-known roots (extra roots can be listed in
' search-roots.txt, one absolute path per line). Returns the folder that holds
' edge-dl-pc-helper.py, or "" when nothing is found.
Function ScanRoots()
  Dim roots(12), n, i, hit, ts, line
  roots(0) = "D:\script\Local"
  roots(1) = sh.ExpandEnvironmentStrings("%USERPROFILE%") & "\script\Local"
  roots(2) = "D:\script"
  n = 3
  If fso.FileExists(baseDir & "\search-roots.txt") Then
    On Error Resume Next
    Set ts = fso.OpenTextFile(baseDir & "\search-roots.txt", 1)
    If Err.Number = 0 Then
      Do Until ts.AtEndOfStream
        line = Trim(ts.ReadLine)
        If Len(line) > 0 And n <= 11 Then
          roots(n) = line
          n = n + 1
        End If
      Loop
      ts.Close
    End If
    On Error GoTo 0
  End If
  ScanRoots = ""
  For i = 0 To n - 1
    hit = Walk(roots(i), 0)
    If Len(hit) > 0 Then
      ScanRoots = hit
      Exit Function
    End If
  Next
End Function

' Depth-limited recursive walk. Returns the folder containing the helper.
Function Walk(d, depth)
  Dim folder, sub, nm, hit
  Walk = ""
  If Not fso.FolderExists(d) Then Exit Function
  If HasHelper(d) Then
    Walk = d
    Exit Function
  End If
  If depth >= MAX_DEPTH Then Exit Function
  On Error Resume Next
  Set folder = fso.GetFolder(d)
  If Err.Number <> 0 Then
    On Error GoTo 0
    Exit Function
  End If
  For Each sub In folder.SubFolders
    nm = LCase(sub.Name)
    If nm <> ".git" And nm <> "node_modules" And nm <> "archive" _
       And nm <> "$recycle.bin" And nm <> ".github" And nm <> ".venv" Then
      If fso.FileExists(sub.Path & "\tools\" & HELPER_NAME) Then
        Walk = sub.Path & "\tools"
        Exit Function
      End If
      hit = Walk(sub.Path, depth + 1)
      If Len(hit) > 0 Then
        Walk = hit
        Exit Function
      End If
    End If
  Next
  On Error GoTo 0
End Function

Function FindPython()
  Dim cands, i
  cands = Array( _
    sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python315\pythonw.exe", _
    sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python313\pythonw.exe", _
    sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python312\pythonw.exe", _
    sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\Python\Python311\pythonw.exe", _
    "C:\Program Files\Python315\pythonw.exe", _
    "C:\Program Files\Python312\pythonw.exe", _
    sh.ExpandEnvironmentStrings("%USERPROFILE%") & "\scoop\apps\python\current\pythonw.exe" _
  )
  FindPython = ""
  For i = 0 To UBound(cands)
    If fso.FileExists(cands(i)) Then
      FindPython = cands(i)
      Exit Function
    End If
  Next
End Function