@echo off
setlocal
cd /d "%~dp0"
set "PORTAL_URL=http://localhost:5173"

powershell -NoProfile -ExecutionPolicy Bypass -Command "try { Invoke-WebRequest -Uri '%PORTAL_URL%' -TimeoutSec 2 -UseBasicParsing | Out-Null; exit 0 } catch { exit 1 }"
if %ERRORLEVEL% EQU 0 (
  echo O portal ja esta rodando. Abrindo no navegador...
  start "" "%PORTAL_URL%"
  exit /b 0
)

if not exist "node_modules" (
  echo Dependencias nao encontradas. Instalando...
  call npm install
  if errorlevel 1 (
    echo.
    echo Falha ao instalar dependencias.
    pause
    exit /b 1
  )
)

start "" "%PORTAL_URL%"
call npm run dev -- --host 127.0.0.1
pause
