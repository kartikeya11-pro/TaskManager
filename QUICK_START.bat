@echo off
echo ============================================
echo TaskManager - Quick Start Script
echo ============================================
echo.

echo Checking Node.js installation...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo Checking MySQL installation...
mysql --version
if %errorlevel% neq 0 (
    echo WARNING: MySQL client not found in PATH
    echo Make sure MySQL Server is running!
)

echo.
echo ============================================
echo Step 1: Starting MySQL Service
echo ============================================
net start MySQL80
if %errorlevel% neq 0 (
    echo MySQL service might already be running or named differently
)

echo.
echo ============================================
echo Step 2: Creating Database
echo ============================================
echo Please enter your MySQL root password when prompted:
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS taskmanager_db; CREATE DATABASE IF NOT EXISTS taskmanager_db_test; SHOW DATABASES;"

echo.
echo ============================================
echo Step 3: Installing Backend Dependencies
echo ============================================
cd backend
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
) else (
    echo Backend dependencies already installed
)

echo.
echo ============================================
echo Step 4: Installing Frontend Dependencies
echo ============================================
cd ..\frontend
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
) else (
    echo Frontend dependencies already installed
)

echo.
echo ============================================
echo Step 5: Starting Servers
echo ============================================
echo.
echo Starting Backend Server on http://localhost:5000
echo Starting Frontend Server on http://localhost:5173
echo.
echo Press Ctrl+C in each terminal to stop the servers
echo.
pause

cd ..\backend
start "TaskManager Backend" cmd /k "npm start"

timeout /t 3 /nobreak >nul

cd ..\frontend
start "TaskManager Frontend" cmd /k "npm run dev"

echo.
echo ============================================
echo Servers Started!
echo ============================================
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Open your browser and navigate to:
echo http://localhost:5173
echo.
echo Check TESTING_GUIDE.md for complete testing instructions
echo ============================================
pause
