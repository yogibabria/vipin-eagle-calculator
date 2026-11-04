@echo off
setlocal enabledelayedexpansion

echo ============================================================
echo   Vipin Eagle Calculator - GitHub Repository & Deploy
echo ============================================================
echo.

cd /d "%~dp0"

echo [1/5] Checking Git...
where git >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Git is not installed or not in your PATH.
    echo Please install Git for Windows: https://git-scm.com/download/win
    pause
    exit /b 1
)
echo       Git is available.

echo.
echo [2/5] Configuring Git User Identity...
git config user.name >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo       Setting default Git name: Yogi Babria
    git config --global user.name "Yogi Babria"
)

git config user.email >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo       Setting default Git email: yogibabria@users.noreply.github.com
    git config --global user.email "yogibabria@users.noreply.github.com"
)
echo       Identity:
git config user.name
git config user.email

echo.
echo [3/5] Staging and Committing Project Files...
if not exist ".git" (
    git init
    git branch -M main
)
git add -A
git commit -m "feat: Vipin Eagle Calculator PWA v1.0.0"

echo.
echo [4/5] Checking GitHub Remote...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/yogibabria/vipin-eagle-calculator.git

echo.
echo [5/5] Deploying to GitHub (https://github.com/yogibabria/vipin-eagle-calculator)...
echo.

where gh >nul 2>&1
if %ERRORLEVEL% equ 0 (
    echo Found GitHub CLI (gh). Attempting automated create & push...
    gh repo create yogibabria/vipin-eagle-calculator --public --source=. --remote=origin --push
    if %ERRORLEVEL% equ 0 (
        goto SUCCESS
    )
    echo Notice: gh create returned non-zero (repo may already exist or needs auth). Falling back to standard git push...
)

echo Pushing main branch to GitHub via Git...
git push -u origin main

if %ERRORLEVEL% equ 0 (
    goto SUCCESS
) else (
    echo.
    echo ------------------------------------------------------------
    echo Notice: If GitHub asked for a password or rejected the push:
    echo 1. Ensure the repository 'vipin-eagle-calculator' is created on GitHub
    echo    under https://github.com/new
    echo 2. For passwords, GitHub requires a Personal Access Token (PAT)
    echo    or sign-in via Git Credential Manager / GitHub Desktop.
    echo ------------------------------------------------------------
    pause
    exit /b 1
)

:SUCCESS
echo.
echo ============================================================
echo   SUCCESS! Project deployed to GitHub:
echo   https://github.com/yogibabria/vipin-eagle-calculator
echo ============================================================
echo.
echo To enable GitHub Pages (free online PWA link):
echo 1. Open: https://github.com/yogibabria/vipin-eagle-calculator/settings/pages
echo 2. Under 'Build and deployment' -> 'Branch', choose 'main' and '/(root)'
echo 3. Click Save. Your live PWA link will be ready in 1 minute!
echo.
pause