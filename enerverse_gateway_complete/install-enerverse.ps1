param(
  [string]$ProjectPath = "D:\Projects\enerverse"
)

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "EnerVerse Gateway Installer" -ForegroundColor Green
Write-Host "Target: $ProjectPath" -ForegroundColor Cyan
Write-Host ""

if (-not (Test-Path $ProjectPath)) {
  throw "Project folder not found: $ProjectPath"
}

$packageJson = Join-Path $ProjectPath "package.json"

if (-not (Test-Path $packageJson)) {
  throw "package.json was not found. Confirm that this is the Next.js project root."
}

$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$projectParent = Split-Path $ProjectPath -Parent
$backupPath = Join-Path $projectParent "enerverse-backup-$timestamp"

Write-Host "Creating backup at:" -ForegroundColor Yellow
Write-Host $backupPath
New-Item -ItemType Directory -Force -Path $backupPath | Out-Null

$relativeFiles = @(
  "next.config.ts",
  "src\app\layout.tsx",
  "src\app\globals.css",
  "src\app\page.tsx",
  "src\app\home\page.tsx",
  "src\components\gateway\GatewayPage.tsx",
  "src\components\gateway\EnerVerseLogo.tsx",
  "src\components\gateway\CinematicPark.tsx"
)

foreach ($relativeFile in $relativeFiles) {
  $sourceExisting = Join-Path $ProjectPath $relativeFile

  if (Test-Path $sourceExisting) {
    $backupFile = Join-Path $backupPath $relativeFile
    $backupDirectory = Split-Path $backupFile -Parent

    New-Item -ItemType Directory -Force -Path $backupDirectory | Out-Null
    Copy-Item -Force $sourceExisting $backupFile
  }
}

$payloadPath = Join-Path $PSScriptRoot "payload"

if (-not (Test-Path $payloadPath)) {
  throw "Installer payload was not found: $payloadPath"
}

Write-Host ""
Write-Host "Copying the complete gateway implementation..." -ForegroundColor Green
Copy-Item -Path (Join-Path $payloadPath "*") -Destination $ProjectPath -Recurse -Force

Write-Host ""
Write-Host "Refreshing required packages..." -ForegroundColor Green
Push-Location $ProjectPath

try {
  npm install gsap lucide-react
}
finally {
  Pop-Location
}

Write-Host ""
Write-Host "Installation complete." -ForegroundColor Green
Write-Host "Backup: $backupPath" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next commands:" -ForegroundColor Cyan
Write-Host "cd $ProjectPath"
Write-Host "npm run dev"
Write-Host ""
