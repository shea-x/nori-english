param(
  [string]$Time = "20:30"
)

# 一键在 Windows 任务计划程序中注册每天强制英语提醒（可随时删除）
# 触发时会弹出系统提示框，并自动打开 http://localhost:3456
$taskName = "EnglishComicStudioDailyReminder"
$appDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$launchScript = Join-Path $appDir "trigger-reminder.ps1"

@"
Add-Type -AssemblyName PresentationFramework
# 确保本地服务已启动
`$running = Get-NetTCPConnection -LocalPort 3456 -State Listen -ErrorAction SilentlyContinue
if (-not `$running) {
  Start-Process -FilePath "node" -ArgumentList "`"$appDir\server.js`"" -WindowStyle Hidden
  Start-Sleep -Seconds 1
}
`$res = [System.Windows.MessageBox]::Show(
  "⏰ 每日 10 分钟英语开口时间到啦！`n`n点击【确定】立刻打开漫画英语小站开始打卡！",
  "💥 漫画英语小站 · 强制提醒",
  [System.Windows.MessageBoxButton]::OKCancel,
  [System.Windows.MessageBoxImage]::Information
)
if (`$res -eq [System.Windows.MessageBoxResult]::OK) {
  Start-Process "http://localhost:3456"
}
"@ | Set-Content -Path $launchScript -Encoding UTF8

$action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$launchScript`""
$trigger = New-ScheduledTaskTrigger -Daily -At $Time
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable

Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Settings $settings -Force | Out-Null
Write-Host "✅ 已设置每天 $Time 的 Windows 强制提醒（任务名：$taskName）！" -ForegroundColor Green
Write-Host "如需取消，执行：Unregister-ScheduledTask -TaskName $taskName -Confirm:`$false" -ForegroundColor Yellow
