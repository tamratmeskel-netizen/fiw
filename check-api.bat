@echo off
echo ========================================
echo   TMDB Embed API - Status Check
echo ========================================
echo.

echo Checking if API is running...
echo.

curl -s http://localhost:8787/api/health
if errorlevel 1 (
    echo.
    echo ERROR: API is not responding!
    echo.
    echo Possible reasons:
    echo   1. API is not running
    echo   2. Port 8787 is blocked
    echo   3. API crashed
    echo.
    echo Try running: pm2 status
    echo Or start manually: start-api.bat
) else (
    echo.
    echo.
    echo SUCCESS! API is running properly.
    echo.
    echo Access your API at:
    echo   http://localhost:8787
    echo.
    echo Test pages:
    echo   http://localhost:8787/test-player-optimized.html
)

echo.
echo ========================================
pause
