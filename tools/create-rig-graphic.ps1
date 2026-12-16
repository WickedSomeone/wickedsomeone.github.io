Add-Type -AssemblyName PresentationCore, PresentationFramework, WindowsBase

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$output = Join-Path $root 'assets\projects'
$width = 800
$height = 590
$operators = @(
    @{ Name = 'IInputOperator'; Members = 'MovementVector  /  JumpAction (event)'; Color = '#E5B468' },
    @{ Name = 'IMovementOperator'; Members = 'Move()  /  Jump()'; Color = '#91C5B3' },
    @{ Name = 'IAnimatorOperator'; Members = 'IdleWalk()  /  Roll()'; Color = '#A4BBDD' },
    @{ Name = 'IPlayerStateOperator'; Members = 'IStateOperator: ChangeState()'; Color = '#CEACCF' },
    @{ Name = 'ICameraOperator'; Members = 'Look()  /  SnapBehindTarget()'; Color = '#B7C58F' },
    @{ Name = 'IWeaponOperator'; Members = 'No additional members declared'; Color = '#D6A09A' }
)
$converter = [System.Windows.Media.BrushConverter]::new()
$ink = $converter.ConvertFromString('#F7F3EB')
$muted = $converter.ConvertFromString('#C8BFAF')
$paper = $converter.ConvertFromString('#27251F')
$surface = $converter.ConvertFromString('#34312B')
$activeSurface = $converter.ConvertFromString('#403B32')
$border = $converter.ConvertFromString('#71695C')
$accent = $converter.ConvertFromString('#E5B468')
$typeface = [System.Windows.Media.Typeface]::new('Segoe UI')
$mono = [System.Windows.Media.Typeface]::new('Consolas')
$culture = [System.Globalization.CultureInfo]::InvariantCulture

function Draw-Text($dc, [string]$text, [double]$size, $brush, [double]$x, [double]$y, $font) {
    $formatted = [System.Windows.Media.FormattedText]::new(
        $text, $culture, [System.Windows.FlowDirection]::LeftToRight, $font, $size, $brush, 1.0)
    $dc.DrawText($formatted, [System.Windows.Point]::new($x, $y))
}

function Draw-Frame([int]$active) {
    $visual = [System.Windows.Media.DrawingVisual]::new()
    $dc = $visual.RenderOpen()
    $dc.DrawRectangle($paper, $null, [System.Windows.Rect]::new(0, 0, $width, $height))
    Draw-Text $dc 'CHARACTER RIG / ARCHITECTURE' 17 $muted 32 25 $mono
    Draw-Text $dc 'Conceptual view  /  Unity + C#' 15 $muted 32 554 $mono
    $line = [System.Windows.Media.Pen]::new($border, 2)
    $dc.DrawLine($line, [System.Windows.Point]::new(154, 148), [System.Windows.Point]::new(154, 385))
    $dc.DrawLine($line, [System.Windows.Point]::new(271, 385), [System.Windows.Point]::new(309, 385))
    $dc.DrawLine($line, [System.Windows.Point]::new(309, 105), [System.Windows.Point]::new(309, 480))

    $nodes = @(
        @{ Title = 'CharacterRig'; Detail = 'base class'; Top = 87 },
        @{ Title = 'PlayerRig'; Detail = 'extends CharacterRig'; Top = 208 },
        @{ Title = 'IRigOperator'; Detail = 'discovered in base Awake'; Top = 329 }
    )
    for ($i = 0; $i -lt $nodes.Count; $i++) {
        $node = $nodes[$i]
        $highlight = $active -eq $i
        $pen = if ($highlight) { [System.Windows.Media.Pen]::new($accent, 3) } else { $line }
        $fill = if ($highlight) { $activeSurface } else { $surface }
        $dc.DrawRoundedRectangle($fill, $pen, [System.Windows.Rect]::new(32, $node.Top, 239, 79), 4, 4)
        Draw-Text $dc $node.Title 23 $ink 48 ($node.Top + 12) $mono
        Draw-Text $dc $node.Detail 15 $muted 48 ($node.Top + 48) $typeface
    }

    for ($i = 0; $i -lt $operators.Count; $i++) {
        $operator = $operators[$i]
        $top = 73 + ($i * 75)
        $middle = $top + 32
        $color = $converter.ConvertFromString($operator.Color)
        $highlight = $active -eq ($i + 3)
        $connector = if ($highlight) { [System.Windows.Media.Pen]::new($color, 3) } else { $line }
        $dc.DrawLine($connector, [System.Windows.Point]::new(309, $middle), [System.Windows.Point]::new(331, $middle))
        $pen = if ($highlight) { [System.Windows.Media.Pen]::new($color, 2) } else { $line }
        $fill = if ($highlight) { $activeSurface } else { $surface }
        $dc.DrawRoundedRectangle($fill, $pen, [System.Windows.Rect]::new(331, $top, 437, 64), 4, 4)
        $dc.DrawEllipse($color, $null, [System.Windows.Point]::new(350, ($top + 23)), 5, 5)
        Draw-Text $dc $operator.Name 20 $color 365 ($top + 8) $mono
        Draw-Text $dc $operator.Members 16 $ink 365 ($top + 37) $mono
    }
    $dc.Close()
    $bitmap = [System.Windows.Media.Imaging.RenderTargetBitmap]::new(
        $width, $height, 96, 96, [System.Windows.Media.PixelFormats]::Pbgra32)
    $bitmap.Render($visual)
    $bitmap.Freeze()
    return $bitmap
}

$png = [System.Windows.Media.Imaging.PngBitmapEncoder]::new()
$png.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create((Draw-Frame -1)))
$stream = [System.IO.File]::Create((Join-Path $output 'character-rig-pipeline.png'))
try { $png.Save($stream) } finally { $stream.Dispose() }

$gif = [System.Windows.Media.Imaging.GifBitmapEncoder]::new()
$totalFrames = 3 + $operators.Count
for ($i = 0; $i -lt $totalFrames; $i++) {
    $bitmap = Draw-Frame $i
    $gif.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($bitmap))
}
$stream = [System.IO.File]::Create((Join-Path $output 'character-rig-pipeline.gif'))
try { $gif.Save($stream) } finally { $stream.Dispose() }

# WPF's GIF encoder drops timing and loop metadata, so write those GIF blocks explicitly.
$gifPath = Join-Path $output 'character-rig-pipeline.gif'
$bytes = [System.IO.File]::ReadAllBytes($gifPath)
$position = 13
if ($bytes[10] -band 0x80) {
    $position += 3 * [math]::Pow(2, ($bytes[10] -band 7) + 1)
}
$firstBlock = [int]$position
$frameCount = 0
while ($position -lt $bytes.Length) {
    $block = $bytes[$position++]
    if ($block -eq 0x3B) { break }
    if ($block -eq 0x21) {
        $extension = $bytes[$position++]
        if ($extension -eq 0xF9) {
            $bytes[$position + 2] = 150
            $bytes[$position + 3] = 0
            $frameCount++
        }
    } elseif ($block -eq 0x2C) {
        $packed = $bytes[$position + 8]
        $position += 9
        if ($packed -band 0x80) {
            $position += 3 * [math]::Pow(2, ($packed -band 7) + 1)
        }
        $position++
    } else {
        throw "Unexpected GIF block: $block"
    }
    do {
        $length = $bytes[$position++]
        $position += $length
    } while ($length -ne 0)
}
if ($frameCount -ne $totalFrames) { throw "Expected $totalFrames GIF frames; found $frameCount." }
$loop = [byte[]](0x21,0xFF,0x0B,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0)
$stream = [System.IO.File]::Create($gifPath)
try {
    $stream.Write($bytes, 0, $firstBlock)
    $stream.Write($loop, 0, $loop.Length)
    $stream.Write($bytes, $firstBlock, $bytes.Length - $firstBlock)
} finally { $stream.Dispose() }
