@echo off
echo ========================================
echo   TMDB Embed API - Stop Server
echo ========================================
echo.

echo Checking if PM2 is installed...
pm2 --version >nul 2>&1
if errorlevel 1 (
    echo PM2 is not installed.
    echo If you started the API manually, press Ctrl+C in that window.
    pause
    exit /b 1
)

echo Stopping TMDB Embed API...
call pm2 stop tmdb-api
echo.

echo Checking status...
call pm2 status
echo.

echo ========================================
echo   API Stopped
echo ========================================
echo.
echo To start again, run: setup-pm2.bat
echo Or use: pm2 start tmdb-api
echo.

pause
