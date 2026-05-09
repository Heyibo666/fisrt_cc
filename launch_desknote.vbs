Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
batPath = fso.BuildPath(scriptDir, "launch_desknote.bat")

CreateObject("Wscript.Shell").Run """" & batPath & """", 0, False
