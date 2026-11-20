$ErrorActionPreference = "Stop"

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$workflowDirectory = Join-Path $repoRoot ".github\workflows"
$actionlintDirectory = Join-Path $repoRoot "qa-automation\tools\actionlint"
$actionlintPath = Join-Path $actionlintDirectory "actionlint.exe"

if (-not (Test-Path $workflowDirectory)) {
    throw "GitHub Actions workflow directory not found."
}

$workflowFiles = @(
    Get-ChildItem -Path $workflowDirectory -File -Recurse |
    Where-Object { $_.Extension -in ".yml", ".yaml" } |
    Sort-Object FullName
)

if ($workflowFiles.Count -eq 0) {
    throw "No GitHub Actions workflow files were found."
}

New-Item -ItemType Directory -Path $actionlintDirectory -Force | Out-Null

if (-not (Test-Path $actionlintPath)) {
    Write-Host "Downloading Actionlint..."

    $release = Invoke-RestMethod `
        -Uri "https://api.github.com/repos/rhysd/actionlint/releases/latest" `
        -Headers @{ "User-Agent" = "Victora-QA-Workflow-Validator" }

    $asset = $release.assets |
        Where-Object { $_.name -match '^actionlint_.*_windows_amd64\.zip$' } |
        Select-Object -First 1

    if (-not $asset) {
        throw "Could not find the official Windows AMD64 Actionlint release."
    }

    $tempDirectory = Join-Path $env:TEMP "actionlint-download"

    try {
        New-Item -ItemType Directory -Path $tempDirectory -Force | Out-Null

        $zipPath = Join-Path $tempDirectory "actionlint.zip"

        Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $zipPath

        Expand-Archive -Path $zipPath -DestinationPath $tempDirectory -Force

        $downloadedExe = Get-ChildItem `
            -Path $tempDirectory `
            -Filter "actionlint.exe" `
            -Recurse |
            Select-Object -First 1

        if (-not $downloadedExe) {
            throw "Actionlint executable was not found in the downloaded archive."
        }

        Copy-Item $downloadedExe.FullName $actionlintPath -Force
    }
    finally {
        if (Test-Path $tempDirectory) {
            Remove-Item $tempDirectory -Recurse -Force
        }
    }
}

Write-Host "`nActionlint version:"
& $actionlintPath -version

if ($LASTEXITCODE -ne 0) {
    throw "Unable to execute Actionlint."
}

Write-Host "`nValidating $($workflowFiles.Count) GitHub Actions workflow(s)..."

foreach ($workflow in $workflowFiles) {
    $relativePath = $workflow.FullName.Substring($repoRoot.Path.Length + 1)

    Write-Host "`nChecking: $relativePath"

    & $actionlintPath $workflow.FullName

    if ($LASTEXITCODE -ne 0) {
        throw "Actionlint validation failed for: $relativePath"
    }

    Write-Host "PASS: $relativePath"
}

Write-Host "`nPASS: All $($workflowFiles.Count) GitHub Actions workflow(s) validated successfully."
