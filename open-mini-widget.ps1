param(
  [string]$Url = "",
  [int]$Width = 390,
  [int]$Height = 540,
  [switch]$Stealth,
  [double]$Opacity = 1.0,
  [switch]$NoTopMost
)

# 隐身模式默认：38% 真实窗口半透明 + 低对比度网页模式
if ($Stealth) {
  if ($Opacity -ge 0.99) { $Opacity = 0.38 }
  if (-not $Url) { $Url = "https://english-comic-studio-ss.netlify.app/?mini=1&dark=1&stealth=1" }
} else {
  if (-not $Url) { $Url = "https://english-comic-studio-ss.netlify.app/?mini=1&dark=1&stealth=0" }
}

$Opacity = [Math]::Max(0.15, [Math]::Min(1.0, $Opacity))
$alphaByte = [byte]([Math]::Round($Opacity * 255))

# 查找 Edge 或 Chrome 浏览器
$candidates = @(
  "$env:ProgramFiles(x86)\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "$env:ProgramFiles(x86)\Google\Chrome\Application\chrome.exe"
)
$browser = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) {
  Write-Error "未找到 Edge 或 Chrome 浏览器，请直接用浏览器访问：$Url"
  exit 1
}

Add-Type -AssemblyName System.Windows.Forms
$workArea = [System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea
$posX = [Math]::Max(0, $workArea.Right - $Width - 14)
$posY = [Math]::Max(0, $workArea.Bottom - $Height - 14)

# 使用独立临时 profile 目录（放在系统 TEMP 下，避免占用项目目录锁文件）
$profileDir = Join-Path $env:TEMP "english-comic-mini-profile"
if (-not (Test-Path $profileDir)) { New-Item -ItemType Directory -Path $profileDir | Out-Null }

$args = @(
  "--app=$Url",
  "--user-data-dir=`"$profileDir`"",
  "--window-size=$Width,$Height",
  "--window-position=$posX,$posY",
  "--no-first-run",
  "--no-default-browser-check"
)

Start-Process -FilePath $browser -ArgumentList $args

# 调用 Win32 API：右下角定位 + 置顶固定 + 真实半透明（WS_EX_LAYERED）
Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;

public class MiniWinHelper {
  public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);
  [DllImport("user32.dll")] public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);
  [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr hWnd, int nIndex);
  [DllImport("user32.dll")] public static extern int SetWindowLong(IntPtr hWnd, int nIndex, int dwNewLong);
  [DllImport("user32.dll")] public static extern bool SetLayeredWindowAttributes(IntPtr hWnd, uint crKey, byte bAlpha, uint dwFlags);

  public static IntPtr FindByTitle(string keyword) {
    IntPtr found = IntPtr.Zero;
    EnumWindows((hWnd, lParam) => {
      if (!IsWindowVisible(hWnd)) return true;
      StringBuilder sb = new StringBuilder(256);
      GetWindowText(hWnd, sb, 256);
      if (sb.ToString().Contains(keyword)) {
        found = hWnd;
        return false;
      }
      return true;
    }, IntPtr.Zero);
    return found;
  }

  public static void ApplyOpacity(IntPtr hWnd, byte alpha) {
    const int GWL_EXSTYLE = -20;
    const int WS_EX_LAYERED = 0x80000;
    const uint LWA_ALPHA = 0x2;
    int style = GetWindowLong(hWnd, GWL_EXSTYLE);
    SetWindowLong(hWnd, GWL_EXSTYLE, style | WS_EX_LAYERED);
    SetLayeredWindowAttributes(hWnd, 0, alpha, LWA_ALPHA);
  }
}
"@

$HWND_TOPMOST = [IntPtr](-1)
$HWND_NOTOPMOST = [IntPtr](-2)
$SWP_SHOWWINDOW = 0x0040

for ($i = 0; $i -lt 30; $i++) {
  Start-Sleep -Milliseconds 300
  $hwnd = [MiniWinHelper]::FindByTitle("海苔英语成长记")
  if ($hwnd -ne [IntPtr]::Zero) {
    $insertAfter = if ($NoTopMost) { $HWND_NOTOPMOST } else { $HWND_TOPMOST }
    [MiniWinHelper]::SetWindowPos($hwnd, $insertAfter, $posX, $posY, $Width, $Height, $SWP_SHOWWINDOW) | Out-Null
    [MiniWinHelper]::ApplyOpacity($hwnd, $alphaByte)
    Write-Host "✅ 小窗已就绪！按住顶部标题栏可随意拖动并保持置顶固定（当前不透明度：$([Math]::Round($Opacity*100))%）。" -ForegroundColor Green
    exit 0
  }
}

Write-Host "已打开学习小窗（若页面加载较慢未自动置顶，可再双击一次即可立刻置顶并生效透明度）。" -ForegroundColor Yellow
