@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js is required. Install it from https://nodejs.org then run this file again.
  pause
  exit /b 1
)
echo MIFA is starting. Leave this window open.
echo On this computer open http://localhost:8080/
echo Other people open http://THIS-SERVER-NAME:8080/
node server.mjs
pause
