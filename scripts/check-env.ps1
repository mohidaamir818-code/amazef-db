# Read-only check of .env and docker-compose.yml.
# Safe to run repeatedly. Does not print secret values.

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$EnvPath = Join-Path $Root ".env"
$ComposePath = Join-Path $Root "docker-compose.yml"
$GitignorePath = Join-Path $Root ".gitignore"

if (-not (Test-Path -LiteralPath $EnvPath)) {
    Write-Error ".env is missing. Run scripts/init-env.ps1 first."
}

function Read-DotEnv {
    param([string]$Path)
    $map = @{}
    foreach ($line in [System.IO.File]::ReadAllLines($Path)) {
        $trimmed = $line.Trim()
        if ($trimmed.Length -eq 0 -or $trimmed.StartsWith("#")) {
            continue
        }
        $splitAt = $trimmed.IndexOf("=")
        if ($splitAt -lt 1) {
            Write-Error ".env has a line without KEY=VALUE."
        }
        $key = $trimmed.Substring(0, $splitAt).Trim()
        $value = $trimmed.Substring($splitAt + 1).Trim()
        $map[$key] = $value
    }
    return $map
}

function Assert-Identifier {
    param([string]$Name, [string]$Value)
    if ($Value -notmatch '^[a-z_][a-z0-9_]{1,62}$') {
        Write-Error "$Name must be a lowercase identifier, 2 to 63 characters."
    }
}

function Assert-Password {
    param([string]$Name, [string]$Value)
    if ($Value -notmatch '^[A-Za-z0-9]{32,128}$') {
        Write-Error "$Name must be 32 to 128 letters and digits, with no symbols."
    }
}

$envMap = Read-DotEnv $EnvPath
$required = @(
    "POSTGRES_USER",
    "POSTGRES_PASSWORD",
    "POSTGRES_DB",
    "MIGRATOR_DB_USER",
    "MIGRATOR_DB_PASSWORD",
    "APP_DB_USER",
    "APP_DB_PASSWORD",
    "READONLY_DB_USER",
    "READONLY_DB_PASSWORD",
    "POSTGRES_PORT",
    "PGBOUNCER_BIND",
    "PGBOUNCER_PORT"
)

foreach ($key in $required) {
    if (-not $envMap.ContainsKey($key) -or [string]::IsNullOrWhiteSpace($envMap[$key])) {
        Write-Error "$key is missing or empty in .env."
    }
}

Assert-Identifier "POSTGRES_USER" $envMap["POSTGRES_USER"]
Assert-Identifier "POSTGRES_DB" $envMap["POSTGRES_DB"]
Assert-Identifier "MIGRATOR_DB_USER" $envMap["MIGRATOR_DB_USER"]
Assert-Identifier "APP_DB_USER" $envMap["APP_DB_USER"]
Assert-Identifier "READONLY_DB_USER" $envMap["READONLY_DB_USER"]
Assert-Password "POSTGRES_PASSWORD" $envMap["POSTGRES_PASSWORD"]
Assert-Password "MIGRATOR_DB_PASSWORD" $envMap["MIGRATOR_DB_PASSWORD"]
Assert-Password "APP_DB_PASSWORD" $envMap["APP_DB_PASSWORD"]
Assert-Password "READONLY_DB_PASSWORD" $envMap["READONLY_DB_PASSWORD"]

if ($envMap["POSTGRES_USER"] -ne "amazef_admin" -or $envMap["POSTGRES_DB"] -ne "amazef" -or $envMap["MIGRATOR_DB_USER"] -ne "amazef_migrator" -or $envMap["APP_DB_USER"] -ne "amazef_app" -or $envMap["READONLY_DB_USER"] -ne "amazef_readonly") {
    Write-Error "Role names must stay amazef_admin, amazef_migrator, amazef_app, and amazef_readonly. Database name must stay amazef."
}

$passwords = @(
    $envMap["POSTGRES_PASSWORD"],
    $envMap["MIGRATOR_DB_PASSWORD"],
    $envMap["APP_DB_PASSWORD"],
    $envMap["READONLY_DB_PASSWORD"]
)
if (@($passwords | Select-Object -Unique).Count -ne 4) {
    Write-Error "The four database passwords must all be different."
}
$names = @(
    $envMap["POSTGRES_USER"],
    $envMap["MIGRATOR_DB_USER"],
    $envMap["APP_DB_USER"],
    $envMap["READONLY_DB_USER"]
)
foreach ($password in $passwords) {
    if ($names -contains $password) {
        Write-Error "A password must not equal a user name."
    }
}

foreach ($portName in @("POSTGRES_PORT", "PGBOUNCER_PORT")) {
    $portValue = 0
    if (-not [int]::TryParse($envMap[$portName], [ref]$portValue) -or $portValue -lt 1 -or $portValue -gt 65535) {
        Write-Error "$portName must be a TCP port from 1 to 65535."
    }
}
if ($envMap["POSTGRES_PORT"] -eq $envMap["PGBOUNCER_PORT"]) {
    Write-Error "POSTGRES_PORT and PGBOUNCER_PORT must be different."
}
if ($envMap["PGBOUNCER_BIND"] -notin @("0.0.0.0", "127.0.0.1")) {
    Write-Error "PGBOUNCER_BIND must be 0.0.0.0 or 127.0.0.1."
}
if ($envMap.ContainsKey("DATABASE_URL_DIRECT") -and -not [string]::IsNullOrWhiteSpace($envMap["DATABASE_URL_DIRECT"])) {
    $direct = $envMap["DATABASE_URL_DIRECT"]
    if ($direct -notmatch '^postgres(ql)?://') {
        Write-Error "DATABASE_URL_DIRECT must be a postgres URL or empty."
    }
    $bouncerPort = [regex]::Escape($envMap["PGBOUNCER_PORT"])
    if ($direct -match ":$bouncerPort(/|$)") {
        Write-Error "DATABASE_URL_DIRECT must not use the PgBouncer port."
    }
}

$compose = [System.IO.File]::ReadAllText($ComposePath)
if ($compose -match '(?im)^\s*image:\s*\S*(:latest|:16|:v1)\s*$') {
    Write-Error "docker-compose.yml has a floating image tag. Pin the patch version."
}
if ($compose -notmatch 'image:\s*postgres:16\.16') {
    Write-Error "Postgres image must stay pinned at postgres:16.16."
}
if ($compose -notmatch 'image:\s*edoburu/pgbouncer:v1\.26\.1-p0') {
    Write-Error "PgBouncer image must stay pinned at edoburu/pgbouncer:v1.26.1-p0."
}
if ($compose -notmatch '127\.0\.0\.1:\$\{POSTGRES_PORT') {
    Write-Error "Postgres host bind must be hardcoded to 127.0.0.1."
}
if ($compose -match 'POSTGRES_HOST_AUTH_METHOD:\s*trust') {
    Write-Error "TCP auth must not be trust."
}

# A secret pasted into the compose file would be committed. Compare without
# writing the secret into this error.
foreach ($secretName in @("POSTGRES_PASSWORD", "MIGRATOR_DB_PASSWORD", "APP_DB_PASSWORD", "READONLY_DB_PASSWORD")) {
    $secret = $envMap[$secretName]
    if ($compose.Contains($secret)) {
        Write-Error "$secretName is hard-coded in docker-compose.yml."
    }
}

$gitignore = [System.IO.File]::ReadAllText($GitignorePath)
# \r is allowed so a Windows checkout of .gitignore still counts.
if ($gitignore -notmatch '(?m)^\.env\r?$') {
    Write-Error ".gitignore must ignore .env."
}

Write-Output "Env check passed."
