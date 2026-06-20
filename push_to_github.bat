@echo off
echo ============================================
echo TaskManager - Push to GitHub Script
echo ============================================
echo.

echo Checking Git installation...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed or not found in PATH!
    echo Please install Git and try again.
    pause
    exit /b 1
)

echo.
echo Setting up remote origin...
git remote set-url origin https://github.com/kartikeya11-pro/TaskManager.git >nul 2>&1
if %errorlevel% neq 0 (
    git remote add origin https://github.com/kartikeya11-pro/TaskManager.git
)

echo.
echo Staging changes...
git add .

echo.
echo Committing changes...
git commit -m "Implement Forgot and Reset Password features"

echo.
echo Pushing to GitHub (origin)...
echo (If prompted, please authenticate with your GitHub credentials)
echo.
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo Trying master branch instead...
    git push -u origin master
)

echo.
echo ============================================
echo Process completed!
echo ============================================
pause
