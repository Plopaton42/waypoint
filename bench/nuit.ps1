# Lancement du banc sans surveillance (tâche planifiée Windows ou commande directe).
# Reprend la branche, construit, puis lance l'ampleur choisie. Les exécutions déjà mesurées
# dans bench/results/<nom> sont sautées : chaque ampleur complète les précédentes.
# Journal : bench/results/<nom>-<ampleur>.log
#
#   powershell -ExecutionPolicy Bypass -File bench\nuit.ps1 -Ampleur retours
#   powershell -ExecutionPolicy Bypass -File bench\nuit.ps1 -Ampleur 3-essais
#   powershell -ExecutionPolicy Bypass -File bench\nuit.ps1 -Ampleur 5-essais
#   powershell -ExecutionPolicy Bypass -File bench\nuit.ps1 -Ampleur a-blanc   (aucun token)
#
# retours  : fin du test des retours, bras B et C (environ 4 $ d'équivalent API)
# 3-essais : retours, puis 3 essais par écran pour les 4 bras, test d'évolution (environ 32 $)
# 5-essais : retours, puis 5 essais par écran pour les 4 bras, test d'évolution (environ 62 $)
# a-blanc  : toute la chaîne avec l'agent d'essai, dans bench/results/a-blanc
param(
  [ValidateSet("retours", "3-essais", "5-essais", "a-blanc")]
  [string]$Ampleur = "retours",
  [string]$Name = "7-janvier",
  [switch]$SansMiseAJour
)
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)
$env:Path = "$env:USERPROFILE\.local\bin;$env:Path"
# Le nom de la campagne peut être fixé dans le repo (bench/campagne.txt), relu après la mise à jour.
if ($Ampleur -eq "a-blanc") { $Name = "a-blanc" }
New-Item -ItemType Directory -Force "bench\results" | Out-Null
Start-Transcript -Path "bench\results\$Name-$Ampleur.log" -Append

# Étape dont l'échec n'arrête pas la suite (le test des retours peut s'arrêter sur un bras).
function SoftStep([string]$Label, [scriptblock]$Block) {
  try { Step $Label $Block } catch { Write-Host "Étape non bloquante en échec : $_" }
}

function Step([string]$Label, [scriptblock]$Block) {
  Write-Host "`n=== $Label ($(Get-Date -Format 'HH:mm:ss')) ==="
  & $Block
  if ($LASTEXITCODE) { throw "Échec : $Label (code $LASTEXITCODE)" }
}

try {
  if (-not $SansMiseAJour) {
    # Les retouches locales éventuelles sont mises de côté, pas effacées (git stash list).
    Step "Mise de côté des retouches locales" { git stash push -m "avant banc $Name $Ampleur" }
    Step "Reprise de la branche" { git pull --ff-only }
    Step "Dépendances" { pnpm install --frozen-lockfile }
    Step "Packages" { pnpm build }
  }
  # bench/campagne.txt : ligne 1 = nom de la campagne, ligne 2 = version des règles (bench ou composition),
  # ligne 3 = plafond de la campagne en dollars d'équivalent API, toutes étapes comprises (0 = sans plafond).
  $Regles = "bench"
  $Plafond = 0
  if ($Ampleur -ne "a-blanc" -and -not $PSBoundParameters.ContainsKey("Name") -and (Test-Path "bench\campagne.txt")) {
    $lines = @(Get-Content "bench\campagne.txt" | ForEach-Object { $_.Trim() } | Where-Object { $_ })
    $Name = $lines[0]
    if ($lines.Count -gt 1) { $Regles = $lines[1] }
    if ($lines.Count -gt 2) { $Plafond = [double]$lines[2] }
  }
  Write-Host "Campagne : $Name, règles : $Regles, plafond : $Plafond $"
  if ($Ampleur -eq "a-blanc") {
    Step "Banc à blanc" { pnpm bench:run --name=$Name --agent=fixture --runs=1 --regles=composition }
    Step "Retours à blanc" { pnpm bench:retours --name=$Name --agent=fixture --arms=0,B }
    Step "Évolution à blanc" { pnpm bench:evolve --name=$Name --agent=fixture }
    Step "Juge à blanc" { pnpm bench:juge --name=$Name --agent=fixture }
    Step "Rapport" { pnpm bench:report --name=$Name }
  } else {
    Step "Connexion de Claude Code" { claude.exe -p "Réponds ok" --output-format json }
    if ($Ampleur -eq "retours") {
      Step "Test des retours (B,C)" { pnpm bench:retours --name=$Name --arms=B,C }
    } else {
      # Un premier essai des 4 bras, puis les retours (ils partent de cet essai), puis les autres essais :
      # des résultats complets et comparables existent tôt si la limite d'usage coupe le banc.
      $runs = if ($Ampleur -eq "3-essais") { 3 } else { 5 }
      Step "Banc, premier essai" { pnpm bench:run --name=$Name --runs=1 --regles=$Regles --plafond=$Plafond }
      Step "Rapport intermédiaire" { pnpm bench:report --name=$Name }
      SoftStep "Test des retours (0,A,B,C)" { pnpm bench:retours --name=$Name --arms=0,A,B,C --budget=12 --plafond=$Plafond }
      Step "Banc ($runs essais par écran)" { pnpm bench:run --name=$Name --runs=$runs --regles=$Regles --plafond=$Plafond }
      Step "Rapport intermédiaire" { pnpm bench:report --name=$Name }
      SoftStep "Test d'évolution" { pnpm bench:evolve --name=$Name --plafond=$Plafond }
    }
    SoftStep "Juge visuel en aveugle" { pnpm bench:juge --name=$Name --budget=10 --plafond=$Plafond }
    Step "Rapport" { pnpm bench:report --name=$Name }
  }
  Write-Host "`nTerminé : bench\results\$Name\summary.md"
} finally {
  Stop-Transcript
}
