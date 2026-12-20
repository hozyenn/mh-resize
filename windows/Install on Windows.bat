@echo off
rem Copies the MH Resize Free Full panel into your user account's Adobe extensions folder and allows
rem Adobe apps to load panels that are not signed with a developer certificate.
rem Nothing outside your own user account is changed, so no administrator rights are needed.
rem A log of what happened is saved next to this file as "Install log.txt".
setlocal EnableExtensions
chcp 65001 >nul 2>nul
title MH Resize Free Full
cd /d "%~dp0"
set "LOG=%~dp0Install log.txt"
if exist "%LOG%" del "%LOG%" 2>nul
> "%LOG%" echo MH Resize Free Full 4.1 install, %DATE% %TIME% 2>nul
if not exist "%LOG%" set "LOG=%TEMP%\MH Resize install log.txt"
if not exist "%LOG%" > "%LOG%" echo MH Resize Free Full 4.1 install, %DATE% %TIME%
>> "%LOG%" echo Folder: %~dp0
if not exist "Panel\com.mh.resize.full\CSXS\manifest.xml" goto extract
if "%APPDATA%"=="" goto failed
tasklist /fi "imagename eq Illustrator.exe" 2>nul | find /i "Illustrator.exe" >nul
if errorlevel 1 goto closed
echo.
echo Illustrator is open. Save your work and close Illustrator, then press any key here.
pause >nul
tasklist /fi "imagename eq Illustrator.exe" 2>nul | find /i "Illustrator.exe" >nul
if not errorlevel 1 echo Illustrator is still open. The panel will appear after you restart it.
:closed
set "DEST=%APPDATA%\Adobe\CEP\extensions\com.mh.resize.full"
>> "%LOG%" echo Target: %DEST%
if exist "%DEST%" rmdir /s /q "%DEST%"
if not exist "%APPDATA%\Adobe\CEP\extensions" mkdir "%APPDATA%\Adobe\CEP\extensions" 2>nul
xcopy "Panel\com.mh.resize.full" "%DEST%\" /e /i /y /q >nul 2>>"%LOG%"
if errorlevel 1 goto failed
if not exist "%DEST%\jsx\engine.jsx" goto failed
>> "%LOG%" echo Copied the panel.
rem Files from a downloaded ZIP keep a "came from the internet" mark. Remove it so the panel opens.
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-ChildItem -LiteralPath $env:DEST -Recurse | Unblock-File" >nul 2>nul
rem This edition takes the place of MH Resize 3.8 Public.
if exist "%APPDATA%\Adobe\CEP\extensions\com.mh.resize.public" rmdir /s /q "%APPDATA%\Adobe\CEP\extensions\com.mh.resize.public"
set "OK="
for %%v in (9 10 11 12 13 14) do call :allow %%v
if not defined OK goto blocked
>> "%LOG%" echo Done.
echo.
echo MH Resize Free Full is installed.
echo Open Illustrator, then choose Window - Extensions - MH Resize Free Full.
echo In some Illustrator versions the menu is called "Extensions (Legacy)".
echo.
echo To undo: run "Uninstall on Windows.bat"
echo.
pause
exit /b 0
:blocked
echo.
>> "%LOG%" echo FAILED: registry is blocked.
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
echo The installer is running from inside the ZIP, so it cannot find the panel files.
echo 1. Close this window.
echo 2. Right-click the downloaded ZIP and choose "Extract All", then click Extract.
echo 3. Open the new folder and double-click "Install on Windows.bat" there.
>> "%LOG%" echo FAILED: panel files not found here.
echo.
pause
exit /b 1
:failed
echo.
echo MH Resize Free Full could not be copied to:
echo %DEST%
echo Close Illustrator and run the installer again. If it still fails, send
echo "Install log.txt" from this folder to hello@solutionbymh.com.
>> "%LOG%" echo FAILED: could not copy the panel.
echo.
pause
exit /b 1
:allow
reg add "HKCU\Software\Adobe\CSXS.%1" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul 2>nul
if errorlevel 1 (>> "%LOG%" echo CSXS.%1 setting: blocked) else (set "OK=1" & >> "%LOG%" echo CSXS.%1 setting: saved)
exit /b 0
