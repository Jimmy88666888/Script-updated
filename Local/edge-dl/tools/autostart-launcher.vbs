' EdgeDL-PC local helper - stable-path autostart launcher
' This file lives in a fixed location: %LOCALAPPDATA%\EdgeDL-PC\launcher.vbs
' The logon shortcut points here instead of into the userscript project folder,
' so renaming or moving that folder can no longer break autostart.
' It resolves where edge-dl-pc-helper.py currently lives, caches the answer in
' helper-dir.txt, and starts the helper silently. Errors never raise a dialog;
' diagnostics are appended to launcher.log next to this script.
Option Explicit
On Error Resume Next

Const HELPER_NAME = "edge-dl-pc-helper.py"
Const MAX_DEPTH = 3          ' folder levels scanned under each search root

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

Err.Clear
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
  Err.Clear
  Set ts = fso.OpenTextFile(hintFile, 1)
  If Err.Number <> 0 Then Exit Function
  t = ts.ReadAll
  ts.Close
  t = Replace(Replace(Replace(t, vbCr, ""), vbLf, ""), vbTab, "")
  t = Trim(t)
  If InStr(t, Chr(34)) = 1 Then t = Mid(t, 2, Len(t) - 2)
  ReadHint = t
End Function

Sub WriteHint(d)
  Dim ts
  Err.Clear
  Set ts = fso.CreateTextFile(hintFile, True)
  If Err.Number <> 0 Then Exit Sub
  ts.Write d & vbCrLf
  ts.Close
End Sub

Sub WriteLog(msg)
  Dim ts
  Err.Clear
  If fso.FileExists(logFile) Then
    If fso.GetFile(logFile).Size > 200000 Then fso.DeleteFile logFile, True
  End If
  Err.Clear
  Set ts = fso.OpenTextFile(logFile, 8, True)
  If Err.Number <> 0 Then Exit Sub
  ts.WriteLine "[" & Now & "] " & msg
  ts.Close
End Sub

' Breadth-first scan of a few well-known roots. Extra roots may be listed in
' search-roots.txt (one absolute path per line) next to this script.
' Returns the folder that holds edge-dl-pc-helper.py, or "" when not found.
Function ScanRoots()
  Dim roots(12), nRoots, i, j, lvl
  Dim cur(4000), ncur, nxt(4000), nnxt
  Dim folder, fld, nm

  roots(0) = "D:\script\Local"
  roots(1) = sh.ExpandEnvironmentStrings("%USERPROFILE%") & "\script\Local"
  roots(2) = "D:\script"
  nRoots = 3
  If fso.FileExists(baseDir & "\search-roots.txt") Then
    Err.Clear
    Dim ts, line, extra
    Set ts = fso.OpenTextFile(baseDir & "\search-roots.txt", 1)
    If Err.Number = 0 Then
      Do Until ts.AtEndOfStream
        extra = Trim(ts.ReadLine)
        If Len(extra) > 0 And nRoots <= 11 Then
          roots(nRoots) = extra
          nRoots = nRoots + 1
        End If
      Loop
      ts.Close
    End If
  End If

  ncur = 0
  For i = 0 To nRoots - 1
    If fso.FolderExists(roots(i)) Then
      If ncur <= 3999 Then
        cur(ncur) = roots(i)
        ncur = ncur + 1
      End If
    End If
  Next

  For lvl = 0 To MAX_DEPTH
    If ncur = 0 Then Exit For
    For j = 0 To ncur - 1
      If HasHelper(cur(j)) Then
        ScanRoots = cur(j)
        Exit Function
      End If
      If fso.FileExists(cur(j) & "\tools\" & HELPER_NAME) Then
        ScanRoots = cur(j) & "\tools"
        Exit Function
      End If
    Next
    If lvl = MAX_DEPTH Then Exit For
    nnxt = 0
    For j = 0 To ncur - 1
      Set folder = Nothing
      Err.Clear
      Set folder = fso.GetFolder(cur(j))
      If Err.Number = 0 Then
        For Each fld In folder.SubFolders
          nm = LCase(fld.Name)
          If nm <> ".git" And nm <> "node_modules" And nm <> "archive" And nm <> "$recycle.bin" And nm <> ".github" And nm <> ".venv" Then
            If nnxt <= 3998 Then
              nxt(nnxt) = fld.Path
              nnxt = nnxt + 1
            End If
          End If
        Next
      End If
    Next
    For j = 0 To nnxt - 1
      cur(j) = nxt(j)
    Next
    ncur = nnxt
  Next

  ScanRoots = ""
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