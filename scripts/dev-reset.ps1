param(
  [switch]$NoStart,
  [int]$Port = 3000
)

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$normalizedProjectRoot = [System.IO.Path]::GetFullPath($projectRoot)

Write-Host ""
Write-Host "Liquira dev reset" -ForegroundColor Cyan
Write-Host "Project: $normalizedProjectRoot"

$nodeProcesses = @()

try {
  $nodeProcesses = @(Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" -ErrorAction Stop | Where-Object {
    $_.CommandLine -and $_.CommandLine.Contains($normalizedProjectRoot)
  })
} catch {
  Write-Host "Process discovery via Get-CimInstance was skipped: $($_.Exception.Message)" -ForegroundColor DarkGray
}

$stoppedCount = 0
foreach ($process in $nodeProcesses) {
  try {
    Stop-Process -Id $process.ProcessId -Force -ErrorAction Stop
    $stoppedCount++
    Write-Host "Stopped node process $($process.ProcessId)" -ForegroundColor Yellow
  } catch {
    Write-Host "Skipping process $($process.ProcessId): $($_.Exception.Message)"
  }
}

if ($stoppedCount -eq 0) {
  Write-Host "No matching node processes found." -ForegroundColor DarkGray
}

$pathsToRemove = @(
  (Join-Path $normalizedProjectRoot ".next"),
  (Join-Path $normalizedProjectRoot "tsconfig.tsbuildinfo")
)

$removedCount = 0
foreach ($target in $pathsToRemove) {
  if (Test-Path -LiteralPath $target) {
    Remove-Item -LiteralPath $target -Recurse -Force
    $removedCount++
    Write-Host "Removed $target" -ForegroundColor Green
  } else {
    Write-Host "Already clean: $target" -ForegroundColor DarkGray
  }
}

function Get-ListeningProcessIdsForPort {
  param(
    [int]$LocalPort
  )

  try {
    return @(Get-NetTCPConnection -LocalPort $LocalPort -State Listen -ErrorAction Stop | Select-Object -ExpandProperty OwningProcess -Unique)
  } catch {
    $netstatLines = netstat -ano -p tcp | Select-String -Pattern "LISTENING"
    $matching = foreach ($line in $netstatLines) {
      $parts = ($line -split "\s+") | Where-Object { $_ }
      if ($parts.Count -ge 5 -and $parts[1] -match ":(\d+)$" -and [int]$Matches[1] -eq $LocalPort) {
        [int]$parts[-1]
      }
    }

    return @($matching | Select-Object -Unique)
  }
}

if (-not $NoStart) {
  $listeningProcessIds = @(Get-ListeningProcessIdsForPort -LocalPort $Port)

  if ($listeningProcessIds.Count -gt 0) {
    Write-Host ""
    Write-Host "Port $Port is still in use." -ForegroundColor Red

    foreach ($processId in $listeningProcessIds) {
      try {
        $process = Get-Process -Id $processId -ErrorAction Stop
        Write-Host "Port $Port -> PID $processId ($($process.ProcessName))" -ForegroundColor Yellow
      } catch {
        Write-Host "Port $Port -> PID $processId" -ForegroundColor Yellow
      }
    }

    Write-Host ""
    Write-Host "Reset complete, but dev server was not started because the port is occupied." -ForegroundColor Cyan
    Write-Host "Free the port or run: npm run dev -- --port 3001" -ForegroundColor DarkGray
    exit 1
  }

  Write-Host "Starting dev server..." -ForegroundColor Cyan
  Write-Host ""
  Set-Location $normalizedProjectRoot
  & npm.cmd run dev
} else {
  Write-Host ""
  Write-Host "Reset complete. Dev server not started (`-NoStart`)." -ForegroundColor Cyan
}
