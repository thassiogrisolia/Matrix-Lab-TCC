$ErrorActionPreference='Stop'
$root=Split-Path $PSScriptRoot -Parent
$repo=Join-Path $root 'Aplicacao'
$log=Join-Path $root 'Logs\sync.log'
$env:GIT_TERMINAL_PROMPT='0'
function RunGit { param([string[]]$Arguments) $out=& git -C $repo @Arguments 2>&1; if($LASTEXITCODE -ne 0){throw ($out -join ' ')}; $out }
while($true){
 try {
  if(!(Test-Path "$PSScriptRoot\DEFESA.lock")){
   $r=Invoke-RestMethod -UseBasicParsing -Uri ('https://thassiogrisolia.github.io/Matrix-Lab-TCC/version.json?t='+[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()) -TimeoutSec 12
   $target=[string]$r.commit
   if($target -notmatch '^[a-f0-9]{40}$'){throw 'Invalid published revision'}
   $head=[string](RunGit @('rev-parse','HEAD'))
   if($head -ne $target){
    if((RunGit @('status','--porcelain'))){throw 'Local changes; update skipped'}
    if((RunGit @('branch','--show-current')) -ne 'main'){throw 'Not on main'}
    RunGit @('fetch','origin','main') | Out-Null
    RunGit @('merge-base','--is-ancestor',$target,'origin/main') | Out-Null
    RunGit @('merge-base','--is-ancestor',$head,$target) | Out-Null
    if(!(Test-Path "$PSScriptRoot\DEFESA.lock")){
     Set-Content "$root\Backups\previous-commit.txt" $head
     RunGit @('merge','--ff-only',$target) | Out-Null
     Add-Content $log "$(Get-Date -Format o) updated $head -> $target"
    }
   }
  }
 }catch{Add-Content $log "$(Get-Date -Format o) $($_.Exception.Message)"}
 Start-Sleep -Seconds 30
}
