$ErrorActionPreference = "Stop"
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$rootWithSeparator = $root.TrimEnd("\") + "\"
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 8000)
$listener.Start()

Write-Host "Perde sitesi: http://127.0.0.1:8000/"
Write-Host "Site tarayicida aciliyor. Sunucuyu durdurmak icin bu pencereyi kapat."
Start-Process "http://127.0.0.1:8000/"

try {
  while ($listener.Server.IsBound) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $requestLine = $reader.ReadLine()
      if ([string]::IsNullOrWhiteSpace($requestLine)) {
        $client.Close()
        continue
      }

      while ($null -ne ($header = $reader.ReadLine()) -and $header.Length -gt 0) {}
      $requestParts = $requestLine.Split(" ", 3)
      $method = $requestParts[0]
      if ($method -ne "GET" -and $method -ne "HEAD") {
        $status = "405 Method Not Allowed"
        $content = [byte[]]::new(0)
        $contentType = "text/plain; charset=utf-8"
      }
      else {
        $requestUri = [System.Uri]::new("http://127.0.0.1:8000$($requestParts[1])")
        $relativePath = [System.Uri]::UnescapeDataString($requestUri.AbsolutePath.TrimStart("/"))
        if ([string]::IsNullOrEmpty($relativePath)) {
          $relativePath = "index.html"
        }

        $filePath = [System.IO.Path]::GetFullPath((Join-Path $root $relativePath.Replace("/", [System.IO.Path]::DirectorySeparatorChar)))
        if (-not $filePath.StartsWith($rootWithSeparator, [System.StringComparison]::OrdinalIgnoreCase)) {
          $status = "403 Forbidden"
          $content = [byte[]]::new(0)
          $contentType = "text/plain; charset=utf-8"
        }
        elseif (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
          $status = "404 Not Found"
          $content = [byte[]]::new(0)
          $contentType = "text/plain; charset=utf-8"
        }
        else {
          $status = "200 OK"
          $content = [System.IO.File]::ReadAllBytes($filePath)
          $contentType = switch ([System.IO.Path]::GetExtension($filePath).ToLowerInvariant()) {
            ".html" { "text/html; charset=utf-8" }
            ".css" { "text/css; charset=utf-8" }
            ".js" { "text/javascript; charset=utf-8" }
            ".svg" { "image/svg+xml" }
            ".png" { "image/png" }
            ".jpg" { "image/jpeg" }
            ".jpeg" { "image/jpeg" }
            default { "application/octet-stream" }
          }
        }
      }

      $headers = "HTTP/1.1 $status`r`nContent-Type: $contentType`r`nContent-Length: $($content.Length)`r`nX-Content-Type-Options: nosniff`r`nConnection: close`r`n`r`n"
      $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headers)
      $stream.Write($headerBytes, 0, $headerBytes.Length)
      if ($method -ne "HEAD" -and $content.Length -gt 0) {
        $stream.Write($content, 0, $content.Length)
      }
      $stream.Flush()
      $client.Close()
    }
    catch {
      Write-Warning "A local page request failed: $($_.Exception.Message)"
      $client.Close()
    }
  }
}
finally {
  $listener.Stop()
}
