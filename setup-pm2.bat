@echo off
echo ========================================
echo   TMDB Embed API - PM2 Setup (24/7)
echo ========================================
echo.

echo Step 1: Installing PM2 globally...
call npm install -g pm2
if errorlevel 1 (
    echo ERROR: Failed to install PM2
    pause
    exit /b 1
)
echo.

echo Step 2: Installing PM2 Windows Startup...
call npm install -g pm2-windows-startup
if errorlevel 1 (
    echo ERROR: Failed to install pm2-windows-startup
    pause
    exit /b 1
)
echo.

echo Step 3: Configuring PM2 to start on Windows boot...
call pm2-startup install
echo.

echo Step 4: Starting TMDB Embed API with PM2...
cd /d "%~dp0"
call pm2 start apiServer.js --name "tmdb-api"
if errorlevel 1 (
    echo ERROR: Failed to start API with PM2
    pause
    exit /b 1
)
echo.

echo Step 5: Saving PM2 configuration...
call pm2 save
echo.

echo ========================================
echo   SUCCESS! Your API is now running 24/7
echo ========================================
echo.
echo Your API is available at: http://localhost:8787
echo.
echo Useful commands:
echo   pm2 status           - Check if running
echo   pm2 logs tmdb-api    - View logs
echo   pm2 restart tmdb-api - Restart API
echo   pm2 stop tmdb-api    - Stop API
echo   pm2 monit            - Real-time monitoring
echo.
echo The API will automatically:
echo   - Start when Windows boots
echo   - Restart if it crashes
echo   - Run in the background
echo.

call pm2 status
echo.

pause
