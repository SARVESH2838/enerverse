param(
    [string]$ProjectPath = "D:\Projects\enerverse"
)

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "=== EnerVerse One-Shot Recovery ===" -ForegroundColor Cyan
Write-Host "Project: $ProjectPath"
Write-Host ""

Set-Location $ProjectPath

if (-not (Test-Path ".git")) {
    throw "This folder is not a Git repository: $ProjectPath"
}

if (-not (Test-Path "package.json")) {
    throw "package.json was not found in: $ProjectPath"
}

Write-Host "[1/7] Preserving .env.local..." -ForegroundColor Yellow
if (Test-Path ".env.local") {
    Copy-Item ".env.local" ".env.local.oneshot-backup" -Force
    Write-Host "      Backup created: .env.local.oneshot-backup"
} else {
    Write-Host "      No .env.local found. Existing Git files will still be recovered."
}

Write-Host "[2/7] Fetching clean GitHub main..." -ForegroundColor Yellow
git fetch origin main
if ($LASTEXITCODE -ne 0) { throw "git fetch failed." }

Write-Host "[3/7] Restoring tracked code to origin/main..." -ForegroundColor Yellow
git reset --hard origin/main
if ($LASTEXITCODE -ne 0) { throw "git reset failed." }

Write-Host "[4/7] Removing only the temporary auth-patch files..." -ForegroundColor Yellow
$temporaryFiles = @(
    ".env.example",
    "AUTH_FIX_REPORT.md",
    "AUTH_SETUP.md",
    "src\lib\supabase\route.ts"
)

foreach ($file in $temporaryFiles) {
    if (Test-Path $file) {
        Remove-Item $file -Force
    }
}

$temporaryDirs = @(
    "src\app\auth\google",
    "src\lib\auth"
)

foreach ($dir in $temporaryDirs) {
    if (Test-Path $dir) {
        Remove-Item $dir -Recurse -Force
    }
}

Write-Host "[5/7] Applying the minimal Proxy isolation fix..." -ForegroundColor Yellow

$proxy = @'
import type { NextRequest } from "next/server";

import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    "/home/:path*",
    "/tile/:path*",
    "/solar/:path*",
    "/wind/:path*",
    "/flow/:path*",
    "/command/:path*",
    "/profile/:path*",
  ],
};
'@

Set-Content -Path "src\proxy.ts" -Value $proxy -Encoding UTF8

Write-Host "[6/7] Clearing the Next.js build cache..." -ForegroundColor Yellow
if (Test-Path ".next") {
    Remove-Item ".next" -Recurse -Force
}

Write-Host "[7/7] Verifying dependencies and Git state..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) { throw "npm install failed." }

Write-Host ""
Write-Host "=== Recovery Complete ===" -ForegroundColor Green
Write-Host ""
Write-Host "Expected Git state: only src/proxy.ts should be modified."
Write-Host ""
git status

Write-Host ""
Write-Host "NEXT:"
Write-Host "  npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Then open: http://localhost:3000"
Write-Host ""
Write-Host "Do NOT copy the backup file into Git."
