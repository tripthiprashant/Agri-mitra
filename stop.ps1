# AgriMitra - Stop Script
# This script stops all AgriMitra containers

Write-Host "========================================" -ForegroundColor Yellow
Write-Host "   Stopping AgriMitra...               " -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
Write-Host ""

docker compose down

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ AgriMitra stopped successfully" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "✗ Failed to stop AgriMitra" -ForegroundColor Red
    Write-Host ""
}
