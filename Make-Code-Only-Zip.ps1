# Anushilon — Make a code-only zip (run in PowerShell, in your project folder)
# What it does: copies ONLY the files Rumi needs to audit, into a temp folder,
# then zips it to your Desktop as Anushilon-code-only.zip
# It does NOT delete or change anything in your project.
# Included: index.html, bcs.html, bank.html, bank-mcqs.html,
#           assets/js, assets/css, assets/brand, assets/images, docs
# Excluded: .git, archive/, videos, node_modules, any *.zip, *.mp4, *.mov

$ErrorActionPreference = "Stop"

# 1. Find the project root: the folder that contains index.html
$ProjectRoot = Get-Location
if (-not (Test-Path "$ProjectRoot\index.html")) {
    Write-Host "ERROR: index.html not found here. In PowerShell, first run:" -ForegroundColor Red
    Write-Host "  cd <your Anushilon project folder>" -ForegroundColor Yellow
    exit 1
}

$TempDir = Join-Path $env:TEMP "Anushilon-code-only"
$OutZip  = Join-Path ([Environment]::GetFolderPath("Desktop")) "Anushilon-code-only.zip"

if (Test-Path $TempDir) { Remove-Item $TempDir -Recurse -Force }
if (Test-Path $OutZip)  { Remove-Item $OutZip -Force }
New-Item -ItemType Directory -Path $TempDir | Out-Null

# 2. Copy the files Rumi needs
$Include = @("index.html", "bcs.html", "bank.html", "bank-mcqs.html",
              "assets\js", "assets\css", "assets\brand", "assets\images", "docs")
foreach ($Item in $Include) {
    $Source = Join-Path $ProjectRoot $Item
    if (Test-Path $Source) {
        $Dest = Join-Path $TempDir $Item
        $DestParent = Split-Path $Dest -Parent
        if (-not (Test-Path $DestParent)) { New-Item -ItemType Directory -Path $DestParent -Force | Out-Null }
        Copy-Item $Source -Destination $DestParent -Recurse -Force
        Write-Host "  copied: $Item"
    } else {
        Write-Host "  missing (skipped): $Item" -ForegroundColor Yellow
    }
}

# 3. Safety net: remove any big/binary files that slipped in
Get-ChildItem $TempDir -Recurse -File | Where-Object {
    $_.Extension -in @(".mp4", ".mov", ".zip", ".rar", ".7z") -or
    $_.FullName -match "\\\.git\\" -or $_.FullName -match "\\node_modules\\"
} | Remove-Item -Force

# 4. Zip it to the Desktop
Compress-Archive -Path "$TempDir\*" -DestinationPath $OutZip -CompressionLevel Optimal
Remove-Item $TempDir -Recurse -Force

$SizeMB = [math]::Round((Get-Item $OutZip).Length / 1MB, 2)
Write-Host ""
Write-Host "Done! Your zip is on the Desktop:" -ForegroundColor Green
Write-Host "  $OutZip  ($SizeMB MB)"
Write-Host "Attach that file in the chat with Rumi."
if ($SizeMB -gt 25) {
    Write-Host "Still over 25 MB? Run this to find the big files:" -ForegroundColor Yellow
    Write-Host "  Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object -First 10 Name, @{N='MB';E={[math]::Round(`$_.Length/1MB,1)}}"
}
