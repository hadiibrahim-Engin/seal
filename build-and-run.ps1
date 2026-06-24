[CmdletBinding()]
param(
  [int]$Port = 4173,
  [string]$BuildDir = "",
  [switch]$NoOpen
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
if ($PSStyle) {
  $PSStyle.OutputRendering = "PlainText"
}
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrWhiteSpace($BuildDir)) {
  $BuildDir = Join-Path $Root ".vercel-local"
}

function Write-Step($Message) {
  Write-Host "==> $Message"
}

function Join-UnderRoot($Base, $RelativePath) {
  return Join-Path $Base ($RelativePath -replace "/", [IO.Path]::DirectorySeparatorChar)
}

function Assert-RequiredPath($RelativePath) {
  $path = Join-UnderRoot $Root $RelativePath
  if (-not (Test-Path $path)) {
    throw "Missing required path: $RelativePath"
  }
}

function Copy-RelativePath($RelativePath) {
  $source = Join-UnderRoot $Root $RelativePath
  $target = Join-UnderRoot $BuildDir $RelativePath
  $parent = Split-Path -Parent $target
  if ($parent -and -not (Test-Path $parent)) {
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
  }

  if (Test-Path $source -PathType Container) {
    Copy-Item $source $target -Recurse -Force
  } else {
    Copy-Item $source $target -Force
  }
}

function Get-ContentType($Path) {
  switch ([IO.Path]::GetExtension($Path).ToLowerInvariant()) {
    ".html" { "text/html; charset=utf-8"; break }
    ".css"  { "text/css; charset=utf-8"; break }
    ".js"   { "text/javascript; charset=utf-8"; break }
    ".json" { "application/json; charset=utf-8"; break }
    ".png"  { "image/png"; break }
    ".jpg"  { "image/jpeg"; break }
    ".jpeg" { "image/jpeg"; break }
    ".webp" { "image/webp"; break }
    ".svg"  { "image/svg+xml"; break }
    ".ico"  { "image/x-icon"; break }
    default { "application/octet-stream"; break }
  }
}

$required = @(
  "index.html",
  "admin.html",
  "vercel.json",
  "styles.css",
  "_ds_bundle.js",
  "tokens",
  "assets",
  "vendor/react/react.production.min.js",
  "vendor/react/react-dom.production.min.js",
  "ui_kits/website/site.css",
  "ui_kits/website/data.js",
  "ui_kits/website/util.js",
  "ui_kits/website/store.js",
  "ui_kits/website/dist"
)

Write-Step "Checking project files"
foreach ($item in $required) {
  Assert-RequiredPath $item
}

Write-Step "Building static output"
if (Test-Path $BuildDir) {
  Remove-Item $BuildDir -Recurse -Force
}
New-Item -ItemType Directory -Path $BuildDir -Force | Out-Null

$copyItems = @(
  "index.html",
  "admin.html",
  "vercel.json",
  "styles.css",
  "_ds_bundle.js",
  "tokens",
  "assets",
  "vendor",
  "ui_kits/website/site.css",
  "ui_kits/website/data.js",
  "ui_kits/website/util.js",
  "ui_kits/website/store.js",
  "ui_kits/website/dist"
)

foreach ($item in $copyItems) {
  Copy-RelativePath $item
}

$Url = "http://127.0.0.1:$Port/"
Write-Step "Serving $BuildDir"
Write-Host "Open $Url"
Write-Host "Press Ctrl+C to stop."

$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add($Url)

try {
  $listener.Start()
  if (-not $NoOpen) {
    try { Start-Process $Url | Out-Null } catch { }
  }

  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $requestPath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))

    if ([string]::IsNullOrWhiteSpace($requestPath)) {
      $requestPath = "index.html"
    } elseif ($requestPath -eq "admin") {
      $requestPath = "admin.html"
    }

    if ($requestPath -match "(^|/)\.\.(/|$)") {
      $context.Response.StatusCode = 403
      $context.Response.Close()
      continue
    }

    $filePath = Join-UnderRoot $BuildDir $requestPath
    if (Test-Path $filePath -PathType Container) {
      $filePath = Join-Path $filePath "index.html"
    }

    if (-not (Test-Path $filePath -PathType Leaf)) {
      $message = [Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $context.Response.StatusCode = 404
      $context.Response.ContentType = "text/plain; charset=utf-8"
      $context.Response.OutputStream.Write($message, 0, $message.Length)
      $context.Response.Close()
      continue
    }

    $bytes = [IO.File]::ReadAllBytes($filePath)
    $context.Response.StatusCode = 200
    $context.Response.ContentType = Get-ContentType $filePath
    if ($requestPath -like "assets/*" -or $requestPath -like "vendor/*") {
      $context.Response.Headers["Cache-Control"] = "public, max-age=31536000, immutable"
    }
    $context.Response.ContentLength64 = $bytes.Length
    $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $context.Response.Close()
  }
} finally {
  if ($listener.IsListening) {
    $listener.Stop()
  }
  $listener.Close()
}
