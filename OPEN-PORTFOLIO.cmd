@echo off
setlocal
cd /d "%~dp0"
if not exist "node_modules" (
  echo Installing portfolio dependencies...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Make sure Node.js and npm are installed.
    pause
    exit /b 1
  )
)
call npm run dev -- --open
endlocal
