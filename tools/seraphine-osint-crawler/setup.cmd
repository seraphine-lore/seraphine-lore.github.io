@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto install
where py >nul 2>nul
if errorlevel 1 goto use_python
py -3 -m venv .venv
if errorlevel 1 goto fail
goto install
:use_python
python -m venv .venv
if errorlevel 1 goto fail
:install
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto fail
".venv\Scripts\python.exe" -m playwright install chromium
if errorlevel 1 goto fail
echo.
echo Setup complete. Edit reddit-urls.txt, then run run.cmd.
exit /b 0
:fail
echo.
echo Setup failed. Install Python 3.10 or newer and check the error above.
exit /b 1
