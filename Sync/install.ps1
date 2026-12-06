$ErrorActionPreference='Stop'
$repo=Split-Path $PSScriptRoot -Parent
$root=Split-Path $repo -Parent
if((Split-Path $repo -Leaf) -ne 'Aplicacao'){throw 'Expected Aplicacao directory'}
New-Item -ItemType Directory -Force "$root\Sync","$root\Logs","$root\Backups" | Out-Null
Copy-Item "$PSScriptRoot\sync.ps1" "$root\Sync\sync.ps1" -Force
$exe=(Get-Command powershell.exe).Source
$action=New-ScheduledTaskAction -Execute $exe -Argument ('-NoProfile -WindowStyle Hidden -ExecutionPolicy RemoteSigned -File "'+$root+'\Sync\sync.ps1"')
$trigger=New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
$settings=New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -ExecutionTimeLimit ([TimeSpan]::Zero) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName 'MatrixLabSync' -Action $action -Trigger $trigger -Settings $settings -User "$env:USERDOMAIN\$env:USERNAME" -Force | Out-Null
Start-ScheduledTask -TaskName 'MatrixLabSync'
Write-Host "Sync started. To pause, create $root\Sync\DEFESA.lock"
