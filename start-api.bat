@echo off
echo ========================================
echo   TMDB Embed API - Starting Server
echo ========================================
echo.

cd /d "%~dp0"

echo Checking if Node.js is installed...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

echo Starting TMDB Embed API...
echo Server will be available at: http://localhost:8787
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

node apiServer.js

pause
