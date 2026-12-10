# Idempotent Step 2 test. Safe to run more than once.
# Checks roles, then migrate up, the app role's limits, migrate down, and
# migrate up again. Does not print passwords. Empty command output fails.

$ErrorActionPreference = "Stop"
if (Test-Path variable:PSNativeCommandUseErrorActionPreference) {
    $PSNativeCommandUseErrorActionPreference = $false
}

$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

& (Join-Path $PSScriptRoot "init-env.ps1")
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& (Join-Path $PSScriptRoot "check-env.ps1")
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

function Read-DotEnvValue {
    param([string]$Name)
    $path = Join-Path $Root ".env"
    foreach ($line in [System.IO.File]::ReadAllLines($path)) {
        $trimmed = $line.Trim()
        if ($trimmed.StartsWith("$Name=")) {
            return $trimmed.Substring($Name.Length + 1).Trim()
        }
    }
    Write-Error "$Name is missing from .env."
}

$passwords = @(
    (Read-DotEnvValue "POSTGRES_PASSWORD"),
    (Read-DotEnvValue "MIGRATOR_DB_PASSWORD"),
    (Read-DotEnvValue "APP_DB_PASSWORD"),
    (Read-DotEnvValue "READONLY_DB_PASSWORD")
)

function Protect-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    foreach ($secret in $passwords) {
        if (-not [string]::IsNullOrEmpty($secret) -and $Text.Contains($secret)) {
            $Text = $Text.Replace($secret, "[redacted]")
        }
    }
    return ($Text -replace 'SCRAM-SHA-256\S*', '[redacted-verifier]')
}

function Format-Streams {
    param($Result)
    $out = Protect-Text $Result.Stdout
    $err = Protect-Text $Result.Stderr
    if ($out.Length -eq 0) { $out = "<empty>" }
    if ($err.Length -eq 0) { $err = "<empty>" }
    return "exit code: $($Result.ExitCode)`nstdout: [$out]`nstderr: [$err]"
}

# One or more trailing newlines are the normal end of psql -tA output.
# Internal lines stay. A blank result stays blank and the caller rejects it.
function Get-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    return $Text.Replace("`r`n", "`n").Replace("`r", "`n").TrimEnd("`n")
}

function Invoke-Captured {
    param(
        [Parameter(Mandatory = $true)][string]$FileName,
        [Parameter(Mandatory = $true)][string]$Arguments,
        [string]$Stdin = ""
    )
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $FileName
    $psi.Arguments = $Arguments
    $psi.WorkingDirectory = $Root
    $psi.UseShellExecute = $false
    $psi.RedirectStandardInput = $true
    $psi.RedirectStandardOutput = $true
    $psi.RedirectStandardError = $true
    $psi.CreateNoWindow = $true
    $utf8 = New-Object System.Text.UTF8Encoding $false
    $psi.StandardOutputEncoding = $utf8
    $psi.StandardErrorEncoding = $utf8
    $proc = New-Object System.Diagnostics.Process
    $proc.StartInfo = $psi
    # .NET builds the stdin writer from Console.InputEncoding at Start. A UTF-8
    # encoding that emits a BOM writes those bytes into the pipe before the
    # script, so sh looks for a command named psql with a hidden prefix.
    $previousInput = [Console]::InputEncoding
    [Console]::InputEncoding = $utf8
    try {
        [void]$proc.Start()
        $outTask = $proc.StandardOutput.ReadToEndAsync()
        $errTask = $proc.StandardError.ReadToEndAsync()
        $payload = ($Stdin -replace "`r", "").TrimStart([char]0xFEFF)
        if ($payload.Length -gt 0 -and -not $payload.EndsWith("`n")) {
            $payload += "`n"
        }
        $bytes = $utf8.GetBytes($payload)
        $stream = $proc.StandardInput.BaseStream
        $stream.Write($bytes, 0, $bytes.Length)
        $stream.Flush()
        $stream.Close()
        if (-not $proc.WaitForExit(120000)) {
            try { $proc.Kill() } catch { }
            $proc.WaitForExit()
            return @{ ExitCode = 124; Stdout = ""; Stderr = "timed out" }
        }
        $proc.WaitForExit()
        $stdout = $outTask.Result
        $stderr = $errTask.Result
        if ($null -eq $stdout) { $stdout = "" }
        if ($null -eq $stderr) { $stderr = "" }
        return @{ ExitCode = $proc.ExitCode; Stdout = [string]$stdout; Stderr = [string]$stderr }
    }
    finally {
        [Console]::InputEncoding = $previousInput
        try { $proc.Dispose() } catch { }
    }
}

function Invoke-ContainerShell {
    param([Parameter(Mandatory = $true)][string]$Script)
    $docker = (Get-Command docker -ErrorAction Stop).Source
    return Invoke-Captured -FileName $docker -Arguments "compose exec -T -i postgres sh -s" -Stdin $Script
}

function Assert-Output {
    param($Result, [string]$Expected, [string]$What)
    $actual = Get-Text $Result.Stdout
    if ($Result.ExitCode -ne 0 -or $actual.Length -eq 0 -or $actual -ne $Expected) {
        Write-Error "$What failed. Expected exactly [$Expected].`n$(Format-Streams $Result)"
    }
}

Write-Output "Starting Postgres and PgBouncer."
$up = Invoke-Captured -FileName (Get-Command docker).Source -Arguments "compose up -d --wait"
if ($up.ExitCode -ne 0 -or ((Get-Text $up.Stdout).Length -eq 0 -and (Get-Text $up.Stderr).Length -eq 0)) {
    Write-Error "docker compose up failed.`n$(Format-Streams $up)"
}

$roleScript = @'
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA -c "SELECT rolname || '|' || rolsuper::text || '|' || rolcreatedb::text || '|' || rolcreaterole::text || '|' || rolbypassrls::text || '|' || rolreplication::text || '|' || rolcanlogin::text FROM pg_roles WHERE rolname IN ('amazef_migrator', 'amazef_app', 'amazef_readonly') ORDER BY rolname;"
'@
$expectedRoles = "amazef_app|false|false|false|false|false|true`namazef_migrator|false|false|false|false|false|true`namazef_readonly|false|false|false|false|false|true"
Assert-Output (Invoke-ContainerShell $roleScript) $expectedRoles "Role attributes"

$schemaScript = @'
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA -c "SELECT pg_get_userbyid(nspowner) || '|' || has_schema_privilege('amazef_app','public','CREATE')::text || '|' || has_schema_privilege('amazef_readonly','public','CREATE')::text || '|' || has_schema_privilege('amazef_migrator','public','CREATE')::text || '|' || has_schema_privilege('public','public','CREATE')::text FROM pg_namespace WHERE nspname = 'public';"
'@
Assert-Output (Invoke-ContainerShell $schemaScript) "amazef_migrator|false|false|true|false" "Schema owner and CREATE grants"

$cmd = Join-Path $env:SystemRoot "System32\cmd.exe"
$install = Invoke-Captured -FileName $cmd -Arguments "/d /c npm ci --ignore-scripts --no-audit --no-fund"
if ($install.ExitCode -ne 0 -or ((Get-Text $install.Stdout).Length -eq 0 -and (Get-Text $install.Stderr).Length -eq 0)) {
    Write-Error "npm ci failed.`n$(Format-Streams $install)"
}

$node = (Get-Command node.exe -ErrorAction Stop).Source
function Invoke-Migrate {
    param([string]$Action, [int]$Count = 0)
    $arguments = "scripts/migrate.js $Action"
    if ($Count -gt 0) { $arguments += " $Count" }
    $result = Invoke-Captured -FileName $node -Arguments $arguments
    if ($result.ExitCode -ne 0 -or ((Get-Text $result.Stdout).Length -eq 0 -and (Get-Text $result.Stderr).Length -eq 0)) {
        Write-Error "migrate:$Action failed.`n$(Format-Streams $result)"
    }
    return $result
}

function Get-MigrationStatus {
    $result = Invoke-Captured -FileName $cmd -Arguments "/d /c npm run migrate:status"
    if ($result.ExitCode -ne 0) {
        Write-Error "npm run migrate:status failed.`n$(Format-Streams $result)"
    }
    $text = Get-Text $result.Stdout
    if ($text -notmatch '(?s)applied\r?\n(.*?)\r?\npending\r?\n(.*)$') {
        Write-Error "Could not parse migration names from npm run migrate:status.`n$(Format-Streams $result)"
    }
    $applied = @($Matches[1] -split '\r?\n' | Where-Object { $_ -and $_ -ne '(none)' })
    $pending = @($Matches[2] -split '\r?\n' | Where-Object { $_ -and $_ -ne '(none)' })
    return @{ Text = $text; Applied = $applied; Pending = $pending }
}

$archivedDemoName = "20261204140000_sql-editor-demo"
$statusAtStart = Get-MigrationStatus
if ($statusAtStart.Applied -contains $archivedDemoName) {
    Write-Output "Rolling back previously applied archived migration: $archivedDemoName"
    $legacyRollback = Invoke-Captured -FileName $node -Arguments "scripts/migrate.js down-archived $archivedDemoName"
    if ($legacyRollback.ExitCode -ne 0 -or (Get-Text $legacyRollback.Stdout) -notmatch [regex]::Escape($archivedDemoName)) {
        Write-Error "Could not roll back the archived demo migration with its preserved down migration.`n$(Format-Streams $legacyRollback)"
    }
    $statusAfterLegacyRollback = Get-MigrationStatus
    if ($statusAfterLegacyRollback.Applied -contains $archivedDemoName) {
        Write-Error "The archived demo migration remains applied after its down migration."
    }
}

Invoke-Migrate "up" | Out-Null

$migrationsDir = Join-Path $Root "migrations"
$migrationFiles = @(Get-ChildItem -LiteralPath $migrationsDir -File -Filter "*.sql" | Sort-Object Name | ForEach-Object { $_.BaseName })
$statusBeforeDown = Get-MigrationStatus
Write-Output "npm run migrate:status before migrate:down:"
Write-Output $statusBeforeDown.Text
if ($statusBeforeDown.Pending.Count -ne 0 -or $statusBeforeDown.Applied.Count -ne $migrationFiles.Count) {
    Write-Error "Not all current migrations are applied before rollback. Applied: $($statusBeforeDown.Applied.Count); files: $($migrationFiles.Count); pending: $($statusBeforeDown.Pending -join ', ')"
}
if (@(Compare-Object -ReferenceObject $migrationFiles -DifferenceObject $statusBeforeDown.Applied).Count -ne 0) {
    Write-Error "Applied migration names do not match the current migrations folder."
}

$readScript = @'
PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" exec psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "SELECT note FROM public.schema_info WHERE id = 1;"
'@
Assert-Output (Invoke-ContainerShell $readScript) "amazef-db" "amazef_app read of schema_info"

$grantScript = @'
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA -c "SELECT has_table_privilege('amazef_app','public.schema_info','SELECT')::text || '|' || has_table_privilege('amazef_app','public.schema_info','INSERT')::text || '|' || has_table_privilege('amazef_app','public.schema_info','UPDATE')::text || '|' || has_table_privilege('amazef_app','public.schema_info','DELETE')::text || '|' || has_table_privilege('amazef_readonly','public.schema_info','SELECT')::text || '|' || has_table_privilege('amazef_readonly','public.schema_info','INSERT')::text || '|' || has_table_privilege('amazef_readonly','public.schema_info','UPDATE')::text || '|' || has_table_privilege('amazef_readonly','public.schema_info','DELETE')::text;"
'@
Assert-Output (Invoke-ContainerShell $grantScript) "true|true|true|true|true|false|false|false" "Default privileges on schema_info"

$createScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "CREATE TABLE public.amazef_should_fail (id integer);" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo CREATE_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -Eiq "permission denied"
if [ "$?" -ne 0 ]; then
  echo CREATE_UNEXPECTED
  exit 1
fi
echo CREATE_REJECTED
'@
Assert-Output (Invoke-ContainerShell $createScript) "CREATE_REJECTED" "amazef_app CREATE TABLE"

$dropScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "DROP TABLE public.schema_info;" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo DROP_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -Eiq "must be owner|permission denied"
if [ "$?" -ne 0 ]; then
  echo DROP_UNEXPECTED
  exit 1
fi
echo DROP_REJECTED
'@
Assert-Output (Invoke-ContainerShell $dropScript) "DROP_REJECTED" "amazef_app DROP TABLE"
Assert-Output (Invoke-ContainerShell $readScript) "amazef-db" "schema_info still readable after rejected DROP"

$passwordScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "SELECT rolpassword FROM pg_authid" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo PASSWORD_CATALOG_READ_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -Eiq "permission denied"
if [ "$?" -ne 0 ]; then
  echo PASSWORD_CATALOG_UNEXPECTED
  exit 1
fi
echo PASSWORD_CATALOG_REJECTED
'@
Assert-Output (Invoke-ContainerShell $passwordScript) "PASSWORD_CATALOG_REJECTED" "amazef_app read of role passwords"

$opsScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "SELECT count(*) FROM amazef_ops.pgmigrations;" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo OPS_READ_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -Eiq "permission denied"
if [ "$?" -ne 0 ]; then
  echo OPS_UNEXPECTED
  exit 1
fi
echo OPS_REJECTED
'@
Assert-Output (Invoke-ContainerShell $opsScript) "OPS_REJECTED" "amazef_app read of migration history"

Invoke-Migrate "down" $statusBeforeDown.Applied.Count | Out-Null
$statusAfterDown = Get-MigrationStatus
Write-Output "npm run migrate:status after migrate:down:"
Write-Output $statusAfterDown.Text
if ($statusAfterDown.Applied.Count -ne 0 -or $statusAfterDown.Pending.Count -ne $migrationFiles.Count) {
    Write-Error "migrate:down did not revert exactly the applied migrations."
}
$absentScript = @'
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA -c "SELECT (to_regclass('public.schema_info') IS NULL)::text;"
'@
Assert-Output (Invoke-ContainerShell $absentScript) "true" "schema_info removed by migrate:down"

Invoke-Migrate "up" | Out-Null
Assert-Output (Invoke-ContainerShell $readScript) "amazef-db" "amazef_app read after migrate:up again"
$statusAfterUp = Get-MigrationStatus
if ($statusAfterUp.Pending.Count -ne 0 -or $statusAfterUp.Applied.Count -ne $migrationFiles.Count) {
    Write-Error "migrate:up did not reapply every current migration."
}

$top = Invoke-Captured -FileName (Get-Command docker).Source -Arguments "top amazef-postgres"
$top2 = Invoke-Captured -FileName (Get-Command docker).Source -Arguments "top amazef-pgbouncer"
if ($top.ExitCode -ne 0 -or $top2.ExitCode -ne 0 -or (Get-Text $top.Stdout).Length -eq 0 -or (Get-Text $top2.Stdout).Length -eq 0) {
    Write-Error "docker top failed.`npostgres: $(Format-Streams $top)`npgbouncer: $(Format-Streams $top2)"
}
$topText = (Get-Text $top.Stdout) + "`n" + (Get-Text $top2.Stdout)
foreach ($secret in $passwords) {
    if ($topText.Contains($secret)) {
        Write-Error "A database password is visible in docker top."
    }
}

Write-Output "Step 2 passed."
Write-Output "Roles are limited. Migrations run as amazef_migrator directly to Postgres. amazef_app can read schema_info and cannot create, drop, or read passwords."
