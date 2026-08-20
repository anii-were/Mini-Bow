@echo off
setlocal

set "MONGOD_HOME=%USERPROFILE%\.local\mongodb"
set "MONGOD_EXE="
if exist "%MONGOD_HOME%\mongodb-win32-x86_64-windows-8.3.7\bin\mongod.exe" set "MONGOD_EXE=%MONGOD_HOME%\mongodb-win32-x86_64-windows-8.3.7\bin\mongod.exe"
if not defined MONGOD_EXE for /f "delims=" %%i in ('where mongod 2^>nul') do if not defined MONGOD_EXE set "MONGOD_EXE=%%i"

set "MONGOD_DBPATH=%MONGOD_HOME%\data"
if not exist "%MONGOD_DBPATH%" mkdir "%MONGOD_DBPATH%"

rem ---- MongoDB -----------------------------------------------------------
tasklist /fi "imagename eq mongod.exe" | findstr /i mongod.exe >nul
if errorlevel 1 (
  if defined MONGOD_EXE (
    echo [mini-bow] Starting MongoDB on 127.0.0.1:27017...
    start "mini-bow mongod" /min "%MONGOD_EXE%" --dbpath "%MONGOD_DBPATH%" --port 27017 --bind_ip 127.0.0.1 --logpath "%MONGOD_HOME%\mongod.log" --logappend
    timeout /t 2 /nobreak >nul
  ) else (
    echo [mini-bow] Warning: mongod.exe not found. Install MongoDB or set MONGOD_HOME.
  )
) else (
  echo [mini-bow] MongoDB is already running.
)

rem ---- Mini Bow app ------------------------------------------------------
if not exist ".next\BUILD_ID" (
  echo [mini-bow] First run - building the app...
  call npm run build
)
echo [mini-bow] Starting Mini Bow on http://localhost:3000
call npm start

endlocal
