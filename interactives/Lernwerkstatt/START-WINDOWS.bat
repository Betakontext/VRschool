@echo off
title Quinoa Lernwerkstatt
where py >nul 2>nul
if errorlevel 1 goto python
py -3 "%~dp0start_werkstatt.py"
goto end
:python
where python >nul 2>nul
if errorlevel 1 goto missing
python "%~dp0start_werkstatt.py"
goto end
:missing
echo Python 3 wurde nicht gefunden. Bitte die Anleitung in LIESMICH-3D.md lesen.
:end
pause
