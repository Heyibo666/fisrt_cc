@echo off
echo === DeskNote ===
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [!] 未检测到 Node.js，请先安装：https://nodejs.org
    pause
    exit /b 1
)

echo [1/2] 安装 Electron...
call npm install

echo [2/2] 完成！
echo.
echo 双击 launch_desknote.vbs 启动便签
echo 右键 setup_startup.ps1 ^> 使用 PowerShell 运行 ^> 设置开机自启
pause
