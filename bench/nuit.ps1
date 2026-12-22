# Banc complet sans surveillance, pour une tâche planifiée Windows.
# Reprend la branche, construit, lance les répétitions, le test d'évolution et le rapport.
# Journal : bench/results/<nom>.log
#   powershell -ExecutionPolicy Bypass -File bench\nuit.ps1 -Name 7-janvier-complet -Runs 5
param(
  [string]$Name = "7-janvier-complet",
  [int]$Runs = 5
)
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)
$env:Path = "$env:USERPROFILE\.local\bin;$env:Path"
New-Item -ItemType Directory -Force "bench\results" | Out-Null
Start-Transcript -Path "bench\results\$Name.log" -Append

function Step([string]$Label, [scriptblock]$Block) {
  Write-Host "`n=== $Label ($(Get-Date -Format 'HH:mm:ss')) ==="
  & $Block
  if ($LASTEXITCODE) { throw "Échec : $Label (code $LASTEXITCODE)" }
}

try {
  # Les retouches locales éventuelles sont mises de côté, pas effacées (git stash list).
  Step "Mise de côté des retouches locales" { git stash push -m "avant banc $Name" }
  Step "Reprise de la branche" { git pull --ff-only }
  Step "Dépendances" { pnpm install --frozen-lockfile }
  Step "Packages" { pnpm build }
  Step "Connexion de Claude Code" { claude.exe -p "Réponds ok" --output-format json }
  Step "Banc ($Runs répétitions)" { pnpm bench:run --name=$Name --runs=$Runs }
  Step "Test d'évolution" { pnpm bench:evolve --name=$Name }
  Step "Rapport" { pnpm bench:report --name=$Name }
  Write-Host "`nTerminé : bench\results\$Name\summary.md"
} finally {
  Stop-Transcript
}
