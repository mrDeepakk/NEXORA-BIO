Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 630
$bmp = New-Object System.Drawing.Bitmap($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Background
$bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Rectangle(0, 0, $width, $height)),
    [System.Drawing.Color]::FromArgb(255, 7, 11, 17),
    [System.Drawing.Color]::FromArgb(255, 5, 7, 11),
    [System.Drawing.Drawing2D.LinearGradientMode]::Vertical)
$g.FillRectangle($bg, 0, 0, $width, $height)

# Top glow (soft ellipse)
$glowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(28, 94, 230, 208))
$g.FillEllipse($glowBrush, 120, -320, 960, 560)
$glowBrush.Dispose()

# Fine grid
$gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(16, 154, 170, 190), 1)
for ($x = 0; $x -lt $width; $x += 64) { $g.DrawLine($gridPen, $x, 0, $x, $height) }
for ($y = 0; $y -lt $height; $y += 64) { $g.DrawLine($gridPen, 0, $y, $width, $y) }

# Molecular hexagon mark (center-left area)
$cx = 150
$cy = 315
$r = 96
$hexPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 201, 242, 77), 4)
$tealPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(200, 94, 230, 208), 1.6)

function Get-Point([int]$centerX, [int]$centerY, [int]$radius, [double]$angleDeg) {
    $rad = $angleDeg * [Math]::PI / 180.0
    return New-Object System.Drawing.PointF(($centerX + $radius * [Math]::Cos($rad)), ($centerY + $radius * [Math]::Sin($rad)))
}

$points = @()
for ($i = 0; $i -lt 6; $i++) {
    $points += Get-Point $cx $cy $r (($i * 60) - 90)
}
$g.DrawPolygon($hexPen, $points)

# Diagonal crossing lines
$g.DrawLine($tealPen, (Get-Point $cx $cy $r -90), (Get-Point $cx $cy $r 90))
$g.DrawLine($tealPen, (Get-Point $cx $cy $r -30), (Get-Point $cx $cy $r 150))
$g.DrawLine($tealPen, (Get-Point $cx $cy $r 30), (Get-Point $cx $cy $r 210))

# Nodes
$nodeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 201, 242, 77))
$tealBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 94, 230, 208))
$bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 5, 7, 11))
$g.FillEllipse($tealBrush, $cx - 10, $cy - 10, 20, 20)
foreach ($p in $points) {
    $g.FillEllipse($nodeBrush, $p.X - 9, $p.Y - 9, 18, 18)
}

# Text
$titleFont = New-Object System.Drawing.Font("Segoe UI", 46, [System.Drawing.FontStyle]::Bold)
$subFont = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Regular)
$smallFont = New-Object System.Drawing.Font("Segoe UI", 14, [System.Drawing.FontStyle]::Regular)

$titleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 237, 242, 246))
$subBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 154, 170, 190))
$limeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 201, 242, 77))
$fogBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 93, 107, 122))

$g.DrawString("NEXORA", $titleFont, $titleBrush, 300, 210)
$g.DrawString("BIO", $titleFont, $limeBrush, 540, 210)
$g.DrawString("Engineering Biology for What Comes Next", $subFont, $subBrush, 300, 300)
$g.DrawString("COMPUTATIONAL BIOLOGY · PRECISION ENGINEERING · ADVANCED RESEARCH", $smallFont, $fogBrush, 300, 360)

# Bottom meta
$g.DrawLine((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(60, 201, 242, 77), 2)), 120, 560, 1080, 560)
$g.DrawString("NX-04 · MOLECULAR NETWORK 97.4% · PRECISION INDEX 99.2", $smallFont, $fogBrush, 120, 580)

$g.Dispose()
$bmp.Save((Join-Path $PSScriptRoot "..\public\og-image.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Output "og-image.png generated"