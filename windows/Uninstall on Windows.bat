@echo off
rem Removes the panel. The unsigned-panel setting is turned off too, unless another MH Resize edition needs it.
setlocal
title MH Resize Free Full
if not "%APPDATA%"=="" if exist "%APPDATA%\Adobe\CEP\extensions\com.mh.resize.full" rmdir /s /q "%APPDATA%\Adobe\CEP\extensions\com.mh.resize.full"
set "KEEP="
for %%i in (com.mh.resize com.mh.resize.pro com.mh.resize.free com.solutionbymh.resize com.mh.resize.public) do if exist "%APPDATA%\Adobe\CEP\extensions\%%i" set "KEEP=1"
if not defined KEEP for %%v in (9 10 11 12 13 14) do reg delete "HKCU\Software\Adobe\CSXS.%%v" /v PlayerDebugMode /f >nul 2>nul
echo.
echo MH Resize Free Full is removed.
echo.
pause
