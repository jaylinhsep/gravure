param(
  [string]$Message = "chore: update rotogravure docs"
)

Set-Location $PSScriptRoot
npm run build
if ($LASTEXITCODE -ne 0) {
  Write-Error "Build failed. Aborting commit & push."
  exit 1
}

git add -A
git commit -m $Message
if ($LASTEXITCODE -eq 0) {
  Write-Host "Committed and auto-pushed to GitHub (origin/main)." -ForegroundColor Green
}
