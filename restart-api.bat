@echo off
echo ========================================
echo   TMDB Embed API - Restart Server
echo ========================================
echo.

echo Checking if PM2 is installed...
pm2 --version >nul 2>&1
if errorlevel 1 (
    echo PM2 is not installed.
    echo Please run: setup-pm2.bat
    pause
    exit /b 1
)

echo Restarting TMDB Embed API...
call pm2 restart tmdb-api
echo.

echo Checking status...
call pm2 status
echo.

echo Viewing recent logs...
call pm2 logs tmdb-api --lines 20 --nostream
echo.

echo ========================================
echo   API Restarted Successfully
echo ========================================
echo.
echo Your API is available at: http://localhost:8787
echo.

pause
