@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to serve the 3D models locally.
  echo Install Node.js from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

start "Qin Preview Server" /min cmd /c "node server.js"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8787/"

endlocal