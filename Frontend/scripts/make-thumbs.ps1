# Makes light JPEG copies of the PNG screenshots used by the Work flight.
# The originals are 0.3-2 MB each; the flight needs a card-sized copy (lg)
# and a small copy for the floating screens around each card (sm).
#
#   powershell -ExecutionPolicy Bypass -File scripts/make-thumbs.ps1
#
# Output mirrors the source path: public/assets/x/y.png ->
# public/assets/thumbs/{lg,sm}/x/y.jpg (see src/lib/thumb.ts).

Add-Type -AssemblyName System.Drawing

$root = Join-Path $PSScriptRoot '..\public\assets'
$root = (Resolve-Path $root).Path
$sizes = @{ lg = 1440; sm = 560 }
$quality = @{ lg = 82L; sm = 76L }

$sources = @(
  Get-ChildItem -Path (Join-Path $root 'united-by-art') -Filter *.png
  Get-Item (Join-Path $root 'zaaric.png')
  Get-Item (Join-Path $root '3d-padel-racket.png')
)

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }

foreach ($file in $sources) {
  $rel = $file.FullName.Substring($root.Length + 1)
  $img = [System.Drawing.Image]::FromFile($file.FullName)
  try {
    foreach ($key in $sizes.Keys) {
      $w = [Math]::Min($sizes[$key], $img.Width)
      $h = [int][Math]::Round($img.Height * $w / $img.Width)
      $bmp = New-Object System.Drawing.Bitmap $w, $h
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $g.Clear([System.Drawing.Color]::FromArgb(5, 10, 26))
      $g.DrawImage($img, 0, 0, $w, $h)
      $out = Join-Path (Join-Path (Join-Path $root 'thumbs') $key) ([IO.Path]::ChangeExtension($rel, '.jpg'))
      New-Item -ItemType Directory -Force -Path (Split-Path $out) | Out-Null
      $params = New-Object System.Drawing.Imaging.EncoderParameters 1
      $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), $quality[$key]
      $bmp.Save($out, $codec, $params)
      $g.Dispose(); $bmp.Dispose()
      Write-Output ("{0}  {1} KB" -f $out.Substring($root.Length + 1), [int]((Get-Item $out).Length / 1024))
    }
  } finally { $img.Dispose() }
}
