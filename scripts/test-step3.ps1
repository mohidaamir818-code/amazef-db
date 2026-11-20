# Idempotent Step 3 test. Safe to run more than once.
# Applies the catalogue migrations, rejects bad rows, checks amazef_app,
# then rolls every catalogue migration down and up again.
# Does not print passwords. Empty or unexpected output fails.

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

function Invoke-Migrate {
    param(
        [Parameter(Mandatory = $true)][string]$Action,
        [switch]$RequireChange
    )
    $node = (Get-Command node.exe -ErrorAction Stop).Source
    $result = Invoke-Captured -FileName $node -Arguments "scripts/migrate.js $Action"
    $stdout = Get-Text $result.Stdout
    if ($result.ExitCode -ne 0 -or $stdout.Length -eq 0 -or $stdout -notmatch 'Migrations complete\.') {
        Write-Error "migrate:$Action failed.`n$(Format-Streams $result)"
    }
    if ($RequireChange -and $stdout -match 'No migrations ran') {
        Write-Error "migrate:$Action did not change the database.`n$(Format-Streams $result)"
    }
}

Write-Output "Starting Postgres and PgBouncer."
$docker = (Get-Command docker).Source
$up = Invoke-Captured -FileName $docker -Arguments "compose up -d --wait"
if ($up.ExitCode -ne 0 -or ((Get-Text $up.Stdout).Length -eq 0 -and (Get-Text $up.Stderr).Length -eq 0)) {
    Write-Error "docker compose up failed.`n$(Format-Streams $up)"
}

$cmd = Join-Path $env:SystemRoot "System32\cmd.exe"
$install = Invoke-Captured -FileName $cmd -Arguments "/d /c npm ci --ignore-scripts --no-audit --no-fund"
if ($install.ExitCode -ne 0 -or ((Get-Text $install.Stdout).Length -eq 0 -and (Get-Text $install.Stderr).Length -eq 0)) {
    Write-Error "npm ci failed.`n$(Format-Streams $install)"
}

Invoke-Migrate "up"

$sampleScript = @'
PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -q -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "DELETE FROM product_images WHERE storage_key = 'products/demo/original.jpg'; DELETE FROM product_variants WHERE sku = 'DEMO-1'; DELETE FROM products WHERE slug = 'demo-product'; DELETE FROM categories WHERE slug = 'test'; DELETE FROM stores WHERE slug = 'test-store'; DELETE FROM sellers WHERE business_name = 'A Test Shop'; DELETE FROM users WHERE email = 'buyer@example.com'; WITH new_user AS (INSERT INTO users (email, password_hash, full_name) VALUES ('buyer@example.com', 'hash-value-not-a-password', 'A Test Buyer') RETURNING id), new_seller AS (INSERT INTO sellers (user_id, business_name, country) SELECT id, 'A Test Shop', 'GB' FROM new_user RETURNING id), new_store AS (INSERT INTO stores (seller_id, name, slug) SELECT id, 'Test Store', 'test-store' FROM new_seller RETURNING id), new_category AS (INSERT INTO categories (name, slug) VALUES ('Test', 'test') RETURNING id), new_product AS (INSERT INTO products (store_id, category_id, title, slug, base_price) SELECT s.id, c.id, 'Demo Product', 'demo-product', 1299 FROM new_store s CROSS JOIN new_category c RETURNING id, store_id, currency), new_variant AS (INSERT INTO product_variants (product_id, store_id, sku, price, currency, stock_quantity, is_default) SELECT id, store_id, 'DEMO-1', 1299, currency, 5, true FROM new_product RETURNING id, product_id) INSERT INTO product_images (product_id, variant_id, storage_key, alt_text, position, width, height, thumbnail_path, card_path, full_path) SELECT product_id, id, 'products/demo/original.jpg', 'Demo', 0, 800, 800, 'products/demo/thumb.jpg', 'products/demo/card.jpg', 'products/demo/full.jpg' FROM new_variant; UPDATE products SET description = '' WHERE slug = 'demo-product'; SELECT p.title || '|' || p.currency || '|' || v.sku || '|' || i.storage_key FROM products p JOIN product_variants v ON v.product_id = p.id JOIN product_images i ON i.product_id = p.id WHERE p.slug = 'demo-product';"
'@
Assert-Output (Invoke-ContainerShell $sampleScript) "Demo Product|GBP|DEMO-1|products/demo/original.jpg" "amazef_app insert and read"

$priceScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "INSERT INTO products (store_id, category_id, title, slug, base_price) SELECT s.id, c.id, 'Bad Price', 'bad-price', -1 FROM stores s CROSS JOIN categories c WHERE s.slug = 'test-store' AND c.slug = 'test';" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo PRICE_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -F "products_base_price_check" >/dev/null
if [ "$?" -ne 0 ]; then
  echo PRICE_UNEXPECTED
  printf '%s\n' "$err"
  exit 1
fi
echo PRICE_REJECTED
'@
Assert-Output (Invoke-ContainerShell $priceScript) "PRICE_REJECTED" "negative price"

$slugScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "INSERT INTO products (store_id, category_id, title, slug, base_price) SELECT s.id, c.id, 'Duplicate', 'demo-product', 100 FROM stores s CROSS JOIN categories c WHERE s.slug = 'test-store' AND c.slug = 'test';" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo SLUG_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -F "products_store_slug_unique" >/dev/null
if [ "$?" -ne 0 ]; then
  echo SLUG_UNEXPECTED
  printf '%s\n' "$err"
  exit 1
fi
echo SLUG_REJECTED
'@
Assert-Output (Invoke-ContainerShell $slugScript) "SLUG_REJECTED" "duplicate slug"

$emailScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "INSERT INTO users (email, password_hash, full_name) VALUES ('Buyer@example.com', 'hash-value-not-a-password', 'Other Buyer');" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo EMAIL_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -F "users_email_unique" >/dev/null
if [ "$?" -ne 0 ]; then
  echo EMAIL_UNEXPECTED
  printf '%s\n' "$err"
  exit 1
fi
echo EMAIL_REJECTED
'@
Assert-Output (Invoke-ContainerShell $emailScript) "EMAIL_REJECTED" "duplicate email with different case"

$orphanScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "INSERT INTO products (store_id, category_id, title, slug, base_price) SELECT 0, c.id, 'Orphan', 'orphan-product', 100 FROM categories c WHERE c.slug = 'test';" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo ORPHAN_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -F "products_store_id_fkey" >/dev/null
if [ "$?" -ne 0 ]; then
  echo ORPHAN_UNEXPECTED
  printf '%s\n' "$err"
  exit 1
fi
echo ORPHAN_REJECTED
'@
Assert-Output (Invoke-ContainerShell $orphanScript) "ORPHAN_REJECTED" "orphan foreign key"

$parentScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "UPDATE categories SET parent_id = id WHERE slug = 'test';" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo PARENT_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -F "categories_parent_not_self" >/dev/null
if [ "$?" -ne 0 ]; then
  echo PARENT_UNEXPECTED
  printf '%s\n' "$err"
  exit 1
fi
echo PARENT_REJECTED
'@
Assert-Output (Invoke-ContainerShell $parentScript) "PARENT_REJECTED" "category parent equals itself"

$createScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "CREATE TABLE public.amazef_should_fail (id integer);" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo CREATE_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -Eiq "permission denied"
if [ "$?" -ne 0 ]; then
  echo CREATE_UNEXPECTED
  printf '%s\n' "$err"
  exit 1
fi
echo CREATE_REJECTED
'@
Assert-Output (Invoke-ContainerShell $createScript) "CREATE_REJECTED" "amazef_app CREATE TABLE"

$readonlyEmailScript = @'
PGCONNECT_TIMEOUT=5 PGPASSWORD="$READONLY_DB_PASSWORD" psql -w -q -tA -v ON_ERROR_STOP=1 -h 127.0.0.1 -p 5432 -U "$READONLY_DB_USER" -d "$POSTGRES_DB" -c "SELECT email FROM users WHERE email = 'buyer@example.com';"
'@
Assert-Output (Invoke-ContainerShell $readonlyEmailScript) "buyer@example.com" "amazef_readonly read of email"

$passwordScript = @'
err=$(PGCONNECT_TIMEOUT=5 PGPASSWORD="$READONLY_DB_PASSWORD" psql -w -tA -v ON_ERROR_STOP=1 -h 127.0.0.1 -p 5432 -U "$READONLY_DB_USER" -d "$POSTGRES_DB" -c "SELECT password_hash FROM users WHERE email = 'buyer@example.com';" 2>&1) && status=0 || status=$?
if [ "$status" -eq 0 ]; then
  echo PASSWORD_COLUMN_READ_SUCCEEDED
  exit 1
fi
printf '%s' "$err" | grep -Eiq "permission denied"
if [ "$?" -ne 0 ]; then
  echo PASSWORD_COLUMN_UNEXPECTED
  exit 1
fi
echo PASSWORD_COLUMN_REJECTED
'@
Assert-Output (Invoke-ContainerShell $passwordScript) "PASSWORD_COLUMN_REJECTED" "amazef_readonly read of password_hash"

$appHashScript = @'
PGCONNECT_TIMEOUT=5 PGPASSWORD="$APP_DB_PASSWORD" psql -w -q -tA -v ON_ERROR_STOP=1 -h pgbouncer -p 6432 -U "$APP_DB_USER" -d "$POSTGRES_DB" -c "SELECT (password_hash IS NOT NULL)::text FROM users WHERE email = 'buyer@example.com';"
'@
Assert-Output (Invoke-ContainerShell $appHashScript) "true" "amazef_app can see that password_hash is present"

$countScript = @'
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA -c "SELECT count(*)::text FROM amazef_ops.pgmigrations WHERE name NOT LIKE '%schema-info%';"
'@
Assert-Output (Invoke-ContainerShell $countScript) "8" "catalogue migration count"

1..8 | ForEach-Object {
    Invoke-Migrate "down" -RequireChange
}

$goneScript = @'
psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA -c "SELECT (to_regclass('public.products') IS NULL)::text || '|' || (SELECT note FROM public.schema_info WHERE id = 1);"
'@
Assert-Output (Invoke-ContainerShell $goneScript) "true|amazef-db" "catalogue removed and schema_info kept"

Invoke-Migrate "up" -RequireChange
Assert-Output (Invoke-ContainerShell $countScript) "8" "catalogue migrations applied again"
Assert-Output (Invoke-ContainerShell $sampleScript) "Demo Product|GBP|DEMO-1|products/demo/original.jpg" "amazef_app insert after migrate:up again"

$top = Invoke-Captured -FileName $docker -Arguments "top amazef-postgres"
$top2 = Invoke-Captured -FileName $docker -Arguments "top amazef-pgbouncer"
if ($top.ExitCode -ne 0 -or $top2.ExitCode -ne 0 -or (Get-Text $top.Stdout).Length -eq 0 -or (Get-Text $top2.Stdout).Length -eq 0) {
    Write-Error "docker top failed.`npostgres: $(Format-Streams $top)`npgbouncer: $(Format-Streams $top2)"
}
$topText = (Get-Text $top.Stdout) + "`n" + (Get-Text $top2.Stdout)
foreach ($secret in $passwords) {
    if ($topText.Contains($secret)) {
        Write-Error "A database password is visible in docker top."
    }
}

Write-Output "Step 3 passed."
Write-Output "Catalogue tables exist. Bad prices, duplicate slugs, orphan keys, and self-parent categories are rejected. amazef_readonly cannot read password_hash."
