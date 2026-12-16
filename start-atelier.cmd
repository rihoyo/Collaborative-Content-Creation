@echo off
setlocal
set "NODE=node.exe"
where node.exe >nul 2>nul
if errorlevel 1 set "NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
"%NODE%" "%~dp0artist\lookup-server.mjs"
if errorlevel 1 pause
