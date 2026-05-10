# 设置 PowerShell 控制台为UTF-8编码
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new()
$OutputEncoding = [System.Text.UTF8Encoding]::new()

$startup = [Environment]::GetFolderPath('Startup')
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$vbsPath = Join-Path $scriptDir "launch_desknote.vbs"

$WshShell = New-Object -ComObject WScript.Shell
$shortcut = $WshShell.CreateShortcut("$startup\DeskNote.lnk")
$shortcut.TargetPath = $vbsPath
$shortcut.WorkingDirectory = $scriptDir
$shortcut.WindowStyle = 7
$shortcut.Save()

Write-Host "DeskNote已添加到开机启动"
Write-Host "位置:$startup\DeskNote.lnk"
Write-Host ""
Write-Host "按任意键退出..."
Read-Host "按回车退出"