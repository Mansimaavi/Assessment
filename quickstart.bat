@echo off
REM Quick Start Script for Expense Tracker (Windows)
REM This script sets up and runs the application

echo.
echo 🚀 Expense Tracker - Quick Start
echo ================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ and try again.
    exit /b 1
)

echo ✅ Node.js version:
node -v
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    exit /b 1
)
echo.

REM Setup database
echo 🗄️ Setting up database...
call npm run db:setup
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to setup database
    exit /b 1
)
echo.

REM Success message
echo ✅ Setup complete!
echo.
echo To start the development server:
echo   npm run dev
echo.
echo Then open: http://localhost:3000
echo.
echo Happy tracking! 💰
echo.

pause
