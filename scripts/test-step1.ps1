# Idempotent Step 1 test. Safe to run more than once.
# Creates .env only when it is missing, starts the two containers, and checks
# bind addresses, pool mode, and logins. Does not print passwords.
# Do not run `docker compose config` here. That command prints secret values.

$ErrorActionPreference = "Stop"
# PowerShell 7 would otherwise stop the script when grep or psql returns non-zero.
if (Test-Path variable:PSNativeCommandUseErrorActionPreference) {
    $PSNativeCommandUseErrorActionPreference = $false
}

$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

& (Join-Path $PSScriptRoot "init-env.ps1")
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}
& (Join-Path $PSScriptRoot "check-env.ps1")
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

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

$appUser = Read-DotEnvValue "APP_DB_USER"
$adminUser = Read-DotEnvValue "POSTGRES_USER"
$dbName = Read-DotEnvValue "POSTGRES_DB"
$appPassword = Read-DotEnvValue "APP_DB_PASSWORD"
$adminPassword = Read-DotEnvValue "POSTGRES_PASSWORD"
$bind = Read-DotEnvValue "PGBOUNCER_BIND"

Write-Output "Starting Postgres and PgBouncer."
docker compose up -d --wait
if ($LASTEXITCODE -ne 0) {
    Write-Error "docker compose up failed. Check logs with: docker compose logs"
}

# Native commands that print nothing assign $null in PowerShell, and calling
# .Trim() on that throws. This returns text only when the command exited 0
# and printed something. Otherwise the check stops with a named failure.
function Get-RequiredText {
    param(
        [Parameter(Mandatory = $true)]
        [scriptblock]$Command,
        [Parameter(Mandatory = $true)]
        [string]$What
    )
    $output = & $Command
    $exitCode = $LASTEXITCODE
    $text = ""
    if ($null -ne $output) {
        $text = ((@($output) | ForEach-Object { "$_" }) -join "`n").Trim()
    }
    if ($exitCode -ne 0) {
        $detail = $text
        if ([string]::IsNullOrWhiteSpace($detail)) {
            $detail = "(no output)"
        }
        Write-Error "Could not get $What. Command exited $exitCode. $detail"
    }
    if ([string]::IsNullOrWhiteSpace($text)) {
        Write-Error "Could not get $What. The command succeeded but returned no output."
    }
    return $text
}

$postgresPorts = Get-RequiredText -What "Postgres port bindings" -Command {
    docker inspect --format "{{json .NetworkSettings.Ports}}" amazef-postgres
}
if ($postgresPorts -match '0\.0\.0\.0' -or $postgresPorts -match '"HostIp":"::"') {
    Write-Error "Postgres is published beyond loopback: $postgresPorts"
}
if ($postgresPorts -notmatch '127\.0\.0\.1') {
    Write-Error "Postgres is not bound to 127.0.0.1: $postgresPorts"
}

$pgbouncerPorts = Get-RequiredText -What "PgBouncer port bindings" -Command {
    docker inspect --format "{{json .NetworkSettings.Ports}}" amazef-pgbouncer
}
if ($bind -eq "0.0.0.0" -and $pgbouncerPorts -notmatch '0\.0\.0\.0') {
    Write-Error "PgBouncer is not exposed on 0.0.0.0: $pgbouncerPorts"
}
if ($pgbouncerPorts -notmatch [regex]::Escape($bind)) {
    Write-Error "PgBouncer bind does not match .env: $pgbouncerPorts"
}

$poolLine = Get-RequiredText -What "PgBouncer pool_mode" -Command {
    docker compose exec -T pgbouncer grep -E "^pool_mode " /etc/pgbouncer/pgbouncer.ini
}
if ($poolLine -ne "pool_mode = transaction") {
    Write-Error "PgBouncer pool_mode is '$poolLine', expected transaction."
}

$authLine = Get-RequiredText -What "PgBouncer auth_type" -Command {
    docker compose exec -T pgbouncer grep -E "^auth_type " /etc/pgbouncer/pgbouncer.ini
}
if ($authLine -ne "auth_type = scram-sha-256") {
    Write-Error "PgBouncer auth_type is '$authLine', expected scram-sha-256."
}

$adminLine = Get-RequiredText -What "PgBouncer admin_users" -Command {
    docker compose exec -T pgbouncer grep -E "^admin_users " /etc/pgbouncer/pgbouncer.ini
}
if ($adminLine -ne "admin_users = $adminUser") {
    Write-Error "PgBouncer admin_users is not the superuser name kept out of the auth file. Got: $adminLine"
}
if ($adminLine -eq "admin_users = $appUser") {
    Write-Error "The application user must not be a PgBouncer admin."
}

# No match is the success case, so this does not use grep's exit code.
# cat must return the config. An empty or failed read stops the test.
# A line like "* = host=..." is a wildcard database and fails the test.
$bouncerConfig = Get-RequiredText -What "the PgBouncer config" -Command {
    docker compose exec -T pgbouncer cat /etc/pgbouncer/pgbouncer.ini
}
if ($bouncerConfig -notmatch '(?m)^\[databases\]') {
    Write-Error "PgBouncer config has no [databases] section, so the wildcard check has no result."
}
$wildcardLines = @($bouncerConfig -split '\r?\n' | Where-Object { $_ -match '^\*\s*=' })
if ($wildcardLines.Count -gt 0) {
    Write-Error "PgBouncer is configured with a wildcard database: $($wildcardLines -join '; ')"
}

$postgresImage = Get-RequiredText -What "the Postgres image name" -Command {
    docker inspect --format "{{.Config.Image}}" amazef-postgres
}
$bouncerImage = Get-RequiredText -What "the PgBouncer image name" -Command {
    docker inspect --format "{{.Config.Image}}" amazef-pgbouncer
}
# Compose records the image name you asked for. A registry prefix is normal.
if ($postgresImage -notmatch '(^|/)postgres:17\.12$') {
    Write-Error "Running Postgres image is '$postgresImage'."
}
if ($bouncerImage -notmatch '(^|/)edoburu/pgbouncer:v1\.26\.1-p0$') {
    Write-Error "Running PgBouncer image is '$bouncerImage'."
}

# Windows PowerShell drops native stdout when it also sees stderr, and a
# value assignment then looks empty even though psql printed a row. Run
# docker ourselves with stdout and stderr on separate pipes, and keep -T so
# psql is not attached to a TTY. The script is stdin to `sh -s`. The password
# stays in the container environment. It is not an argument, so `docker top`
# cannot show it. psql -w refuses to prompt.
function Invoke-ContainerShell {
    param(
        [Parameter(Mandatory = $true)][string]$Service,
        [Parameter(Mandatory = $true)][string]$Script
    )
    # The test file may be CRLF. A CR in the remote script breaks sh.
    $Script = ($Script -replace "`r", "")
    if (-not $Script.EndsWith("`n")) {
        $Script += "`n"
    }
    $docker = (Get-Command docker -ErrorAction Stop).Source
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $docker
    $psi.WorkingDirectory = $Root
    $psi.Arguments = "compose exec -T -i $Service sh -s"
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
        $bytes = $utf8.GetBytes($Script)
        $stream = $proc.StandardInput.BaseStream
        $stream.Write($bytes, 0, $bytes.Length)
        $stream.Flush()
        $stream.Close()
        if (-not $proc.WaitForExit(30000)) {
            try { $proc.Kill() } catch { }
            $proc.WaitForExit()
            return @{
                ExitCode = 124
                Stdout = $outTask.Result
                Stderr = "timed out after 30s"
            }
        }
        # The timeout overload can return before the redirected pipes are drained.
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

function Protect-Text {
    param([string]$Text)
    if ($null -eq $Text) { return "" }
    foreach ($secret in @($appPassword, $adminPassword)) {
        if (-not [string]::IsNullOrEmpty($secret) -and $Text.Contains($secret)) {
            $Text = $Text.Replace($secret, "[redacted]")
        }
    }
    return $Text
}

function Format-Streams {
    param($Result)
    $out = Protect-Text $Result.Stdout
    $err = Protect-Text $Result.Stderr
    $outShown = $out
    $errShown = $err
    if ($out.Length -eq 0) { $outShown = "<empty>" }
    if ($err.Length -eq 0) { $errShown = "<empty>" }
    return "exit code: $($Result.ExitCode)`nstdout: [$outShown]`nstderr: [$errShown]"
}

# One trailing newline is what psql -tA prints. Any other extra character fails.
function Get-SingleLine {
    param([string]$Text)
    if ($null -eq $Text -or $Text.Length -eq 0) { return "" }
    if ($Text.EndsWith("`r`n")) { return $Text.Substring(0, $Text.Length - 2) }
    if ($Text.EndsWith("`n") -or $Text.EndsWith("`r")) { return $Text.Substring(0, $Text.Length - 1) }
    return $Text
}

$appScript = @'
PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" exec psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "SELECT current_user, current_database();"
'@
if ($appScript.Contains($appPassword) -or $appScript.Contains($adminPassword)) {
    Write-Error "The application login script contains a password."
}
$expectedLogin = "$appUser|$dbName"
$loginResult = Invoke-ContainerShell -Service "postgres" -Script $appScript
$loginLine = Get-SingleLine $loginResult.Stdout
if ($loginResult.ExitCode -ne 0 -or $loginLine.Length -eq 0 -or $loginLine -ne $expectedLogin) {
    Write-Error "Application login through PgBouncer failed. Expected exactly '$expectedLogin'.`n$(Format-Streams $loginResult)"
}

# Steady-state process list. Fail without printing the line, because that line
# would be the password. The login above uses exec and an environment variable,
# so psql's argv does not contain the secret either.
$topText = @(
    (Get-RequiredText -What "Postgres process list" -Command { docker top amazef-postgres })
    (Get-RequiredText -What "PgBouncer process list" -Command { docker top amazef-pgbouncer })
) -join "`n"
if ($topText.Contains($appPassword) -or $topText.Contains($adminPassword)) {
    Write-Error "A database password is visible in docker top."
}

# Connection refused must not count as a pass. Only an authentication rejection does.
$adminScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$POSTGRES_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "SELECT 1" 2>&1) && status=0 || status=$?
# "bouncer config error" is PgBouncer refusing the superuser: that role is
# named in admin_users and is absent from the auth file. It is not a login.
printf '%s' "$err" | grep -Eiq "authentication failed|password authentication|SASL|no such user|does not exist|not permitted|bouncer config error"
matched=$?
if [ "$status" -eq 0 ]; then
  echo ADMIN_LOGIN_SUCCEEDED
  exit 1
fi
if [ "$matched" -ne 0 ]; then
  printf '%s\n' "ADMIN_LOGIN_UNEXPECTED"
  printf '%s\n' "$err"
  exit 1
fi
echo ADMIN_LOGIN_REJECTED
'@
if ($adminScript.Contains($appPassword) -or $adminScript.Contains($adminPassword)) {
    Write-Error "The admin rejection script contains a password."
}
$adminResult = Invoke-ContainerShell -Service "postgres" -Script $adminScript
$adminLineOut = Get-SingleLine $adminResult.Stdout
if ($adminResult.ExitCode -ne 0 -or $adminLineOut -ne "ADMIN_LOGIN_REJECTED") {
    Write-Error "Superuser login through PgBouncer was not rejected.`n$(Format-Streams $adminResult)"
}

Write-Output "Step 1 passed."
Write-Output "Postgres host bind: $postgresPorts"
Write-Output "PgBouncer host bind: $pgbouncerPorts"
Write-Output "Pool mode: transaction. App login works. Superuser login through PgBouncer was rejected."
