@echo off
title Daily Sage Portal - Starter

echo ========================================
echo   Starting Daily Sage Portal
echo ========================================

:: Check for node_modules in client to see if we need to install
if not exist "client\node_modules\" (
    echo [1/2] Installing Client dependencies...
    cd client && call npm install && cd ..
) else (
    echo [1/2] Client dependencies already installed.
)

:: Check for node_modules in server
if not exist "server\node_modules\" (
    echo [2/2] Installing Server dependencies...
    cd server && call npm install && cd ..
) else (
    echo [2/2] Server dependencies already installed.
)

echo.
echo Launching Server and Client in separate windows...
echo.

:: Start the Server in a new window
start "Daily Sage SERVER" cmd /c "cd server && node server.js"

:: Start the Client in a new window
start "Daily Sage CLIENT" cmd /c "cd client && npm run dev"

echo ========================================
echo   READY! 
echo   Check the new windows for the URLs.
echo ========================================
timeout /t 5
