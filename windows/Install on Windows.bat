@echo off
rem Copies the MH Resize Free Full panel into your user account's Adobe extensions folder and allows
rem Adobe apps to load panels that are not signed with a developer certificate.
rem Nothing outside your own user account is changed, so no administrator rights are needed.
setlocal
title MH Resize Free Full
cd /d "%~dp0"
if not exist "Panel\com.mh.resize.full\CSXS\manifest.xml" goto extract
if "%APPDATA%"=="" goto failed
set "DEST=%APPDATA%\Adobe\CEP\extensions\com.mh.resize.full"
if exist "%DEST%" rmdir /s /q "%DEST%"
xcopy "Panel\com.mh.resize.full" "%DEST%\" /e /i /y /q >nul
if errorlevel 1 goto failed
if not exist "%DEST%\jsx\engine.jsx" goto failed
rem This edition takes the place of MH Resize 3.8 Public.
if exist "%APPDATA%\Adobe\CEP\extensions\com.mh.resize.public" rmdir /s /q "%APPDATA%\Adobe\CEP\extensions\com.mh.resize.public"
set "BLOCKED="
call :allow 11
call :allow 12
call :allow 13
if defined BLOCKED goto blocked
echo.
echo MH Resize Free Full is installed. Close and reopen Illustrator, then choose
echo Window - Extensions - MH Resize Free Full.
echo.
echo To undo: run "Uninstall on Windows.bat"
echo.
pause
exit /b 0
:blocked
echo.
echo The panel was copied, but it cannot open yet.
echo This PC does not let you save the Adobe setting it needs. That is usually decided by
echo your IT department. Trying again will not help.
echo.
echo 1. Give "Note for IT.txt" to your IT department and ask them to allow it.
echo 2. Until then, use the version that needs no installation. In Illustrator choose
echo    File - Scripts - Other Script, then open "MH Resize Free Full.jsx" from this folder.
echo.
pause
exit /b 2
:extract
echo.
echo The panel files were not found next to this installer.
echo Right-click the ZIP, choose "Extract All", then run the installer from the new folder.
echo.
pause
exit /b 1
:failed
echo.
echo MH Resize Free Full could not be installed. Close Illustrator and try again.
echo.
pause
exit /b 1
:allow
reg add "HKCU\Software\Adobe\CSXS.%1" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul 2>nul
if errorlevel 1 set "BLOCKED=1"
exit /b 0
