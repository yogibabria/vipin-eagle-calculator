Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  Vipin Eagle Calculator - GitHub Repository & Deploy" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

$targetDir = $PSScriptRoot
Set-Location $targetDir

# Check Git
$gitCmd = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitCmd) {
    Write-Error "Git is not detected in your PATH. Please install Git: https://git-scm.com/download/win"
    Read-Host "Press Enter to exit"
    exit
}

# Auto-configure git identity if missing
$currentName = git config user.name
if (-not $currentName) {
    Write-Host "Configuring Git User Name: Yogi Babria" -ForegroundColor Yellow
    git config --global user.name "Yogi Babria"
}

$currentEmail = git config user.email
if (-not $currentEmail) {
    Write-Host "Configuring Git User Email: yogibabria@users.noreply.github.com" -ForegroundColor Yellow
    git config --global user.email "yogibabria@users.noreply.github.com"
}

Write-Host "Git Identity:" -ForegroundColor Green
git config user.name
git config user.email
Write-Host ""

if (-not (Test-Path ".git")) {
    Write-Host "Initializing new Git repository..." -ForegroundColor Green
    git init
    git branch -M main
}

Write-Host "Staging files..." -ForegroundColor Green
git add -A

Write-Host "Committing changes..." -ForegroundColor Green
git commit -m "feat: Vipin Eagle Calculator PWA v1.0.0"

$username = "yogibabria"
$repoName = "vipin-eagle-calculator"
$remoteUrl = "https://github.com/$username/$repoName.git"

git remote remove origin 2>$null
git remote add origin $remoteUrl

Write-Host ""
Write-Host "Target Remote: $remoteUrl" -ForegroundColor Cyan

# Check GitHub CLI
$ghCmd = Get-Command gh -ErrorAction SilentlyContinue
$deployed = $false

if ($ghCmd) {
    Write-Host "GitHub CLI (gh) found! Attempting automated repository creation & push..." -ForegroundColor Green
    gh repo create "$username/$repoName" --public --source=. --remote=origin --push
    if ($LASTEXITCODE -eq 0) {
        $deployed = $true
    }
}

if (-not $deployed) {
    Write-Host "Pushing main branch to GitHub via Git..." -ForegroundColor Green
    git push -u origin main
    if ($LASTEXITCODE -eq 0) {
        $deployed = $true
    }
}

if ($deployed) {
    Write-Host ""
    Write-Host "============================================================" -ForegroundColor Green
    Write-Host "  SUCCESS! Project deployed to GitHub:" -ForegroundColor Green
    Write-Host "  https://github.com/$username/$repoName" -ForegroundColor White
    Write-Host "============================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "To enable free GitHub Pages for mobile installation:" -ForegroundColor Cyan
    Write-Host "1. Visit: https://github.com/$username/$repoName/settings/pages" -ForegroundColor White
    Write-Host "2. Under 'Branch', select 'main' and '/(root)'" -ForegroundColor White
    Write-Host "3. Click Save. Your live web app link will be active shortly!" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "If the push failed due to authentication:" -ForegroundColor Yellow
    Write-Host "1. Ensure the empty repository is created at https://github.com/new (Name: vipin-eagle-calculator)" -ForegroundColor White
    Write-Host "2. Sign in when prompted by Git Credential Manager or GitHub Desktop." -ForegroundColor White
}

Write-Host ""
Read-Host "Press Enter to finish"