$ErrorActionPreference = 'Stop'
$rootDir = "c:\CROPSHIP\cropship"
$msDir = "$rootDir\microservices"
$monolithDir = "$rootDir\src\modules"
$sharedContractsDir = "$msDir\shared\contracts"

# Create shared contracts dir
if (-not (Test-Path "$sharedContractsDir")) { New-Item -ItemType Directory -Force -Path "$sharedContractsDir" | Out-Null }

# 1. Copy ALL shared contracts from monolith
Write-Host "Copying shared contracts..."
Get-ChildItem -Path "$monolithDir" -Directory | ForEach-Object {
    $moduleName = $_.Name
    $sharedSrc = Join-Path $_ "shared"
    if (Test-Path "$sharedSrc") {
        $sharedDest = Join-Path "$sharedContractsDir" $moduleName
        if (-not (Test-Path "$sharedDest")) { New-Item -ItemType Directory -Force -Path "$sharedDest" | Out-Null }
        Copy-Item -Path "$sharedSrc\*" -Destination "$sharedDest" -Recurse -Force
    }
}

# 2. Define Module to Microservice mapping
$map = @{
    "admin-service" = @("admin", "system-config", "legal")
    "audit-service" = @("audit")
    "auth-service" = @("auth")
    "catalog-product-service" = @("product", "category", "wishlist")
    "customer-service" = @("customer")
    "logistics-service" = @("logistics", "location")
    "notification-service" = @("notification")
    "order-service" = @("order", "cart")
    "payment-service" = @("payment")
    "promotion-service" = @("promotion")
    "search-service" = @("search")
    "supplier-service" = @("supplier")
    "user-service" = @("user")
}

# 3. Copy application and domain layers
Write-Host "Copying application and domain layers..."
foreach ($ms in $map.Keys) {
    $msPath = Join-Path "$msDir" $ms
    if (-not (Test-Path "$msPath")) { continue }

    foreach ($monolithModule in $map[$ms]) {
        $internalPath = Join-Path "$monolithDir" "$monolithModule\internal"
        if (-not (Test-Path "$internalPath")) { continue }

        # Copy Application
        $appPaths = @("application\commands", "application\queries", "application\mappers", "application\dtos")
        foreach ($appPath in $appPaths) {
            $src = Join-Path "$internalPath" $appPath
            if (Test-Path "$src") {
                $dest = Join-Path "$msPath" "src\application"
                # Copy children directly into dest directory equivalent
                $destSub = Join-Path $dest (Split-Path $appPath -Leaf)
                if (-not (Test-Path "$destSub")) { New-Item -ItemType Directory -Force -Path "$destSub" | Out-Null }
                Copy-Item -Path "$src\*" -Destination "$destSub" -Recurse -Force
            }
        }

        # Copy Domain
        $domainPaths = @("domain\events", "domain\value-objects")
        foreach ($domainPath in $domainPaths) {
            $src = Join-Path "$internalPath" $domainPath
            if (Test-Path "$src") {
                $dest = Join-Path "$msPath" "src\domain"
                $destSub = Join-Path $dest (Split-Path $domainPath -Leaf)
                if (-not (Test-Path "$destSub")) { New-Item -ItemType Directory -Force -Path "$destSub" | Out-Null }
                Copy-Item -Path "$src\*" -Destination "$destSub" -Recurse -Force
            }
        }
    }
}

# 4. Regex Replacements
Write-Host "Running regex replacements across microservices..."
$tsFiles = Get-ChildItem -Path "$msDir" -Filter "*.ts" -Recurse -File | Where-Object { $_.FullName -notmatch "node_modules|dist" }

foreach ($file in $tsFiles) {
    $content = Get-Content -Path $file.FullName -Raw
    $originalContent = $content

    # Fix monolith shared imports -> @shared/contracts/[module]
    $content = [regex]::Replace($content, 'src/modules/([^/]+)/shared([^''"]*)', '@shared/contracts/$1$2')

    # Fix models -> aggregates pathing
    $content = [regex]::Replace($content, 'domain/models/([^''"]+)', 'domain/aggregates/$1')
    
    # Fix cross-module internal leaks if they point to shared 
    # Example: ../../../notification/internal/domain/contracts/... -> @shared/contracts/notification/...
    # Note: We might just let tsc catch the remaining cross-module leaks for manual fixing.

    if ($content -cne $originalContent) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
    }
}

Write-Host "Done!"
