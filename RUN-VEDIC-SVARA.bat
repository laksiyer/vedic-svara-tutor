@echo off
setlocal
title Vedic Svara Tutor
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed.
  echo Attempting to install Node.js LTS...
  where winget >nul 2>nul
  if errorlevel 1 (
    start "" https://nodejs.org/en/download
    echo Install the LTS version, then run this file again.
    pause
    exit /b 1
  )
  winget install --id OpenJS.NodeJS.LTS -e --accept-package-agreements --accept-source-agreements
  if exist "C:\Program Files\nodejs\node.exe" set "PATH=C:\Program Files\nodejs;%PATH%"
)

if not exist "%~dp0website\package.json" (
  echo Put this BAT file in the main vedic-svara-tutor folder beside the website folder.
  pause
  exit /b 1
)

cd /d "%~dp0website"
if not exist "node_modules" call npm install

start "" http://localhost:5173/
call npm run dev
pause
