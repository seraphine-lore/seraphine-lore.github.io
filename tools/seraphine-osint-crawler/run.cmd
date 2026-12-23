@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  call setup.cmd
  if errorlevel 1 exit /b 1
)
".venv\Scripts\python.exe" crawler.py %*
set "RESULT=%ERRORLEVEL%"
if not "%RESULT%"=="0" echo Capture finished with warnings or errors. See the evidence register.
exit /b %RESULT%
