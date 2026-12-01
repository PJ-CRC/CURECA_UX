@echo off
rem Figma AI Run - demo (dev PC only, not in the release)
rem  - unpacks dist\UX_AI_TEST_Workbench_Demo_v{VERSION}_Windows.zip to %LOCALAPPDATA%\UX_AI_TEST_Workbench_Demo\app and runs it
rem  - the demo uses port 8766, so it runs side by side with the real Workbench (8765)
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0tools\demo_run.ps1"
