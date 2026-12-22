# Figma AI Run (윈도우) — 터미널 창 없이 Workbench 서버를 뒤에서 띄우고 브라우저를 연다
#  - Figma AI Run.bat(또는 바탕 화면 바로가기)이 창을 숨긴 채 이 스크립트를 부른다
#  - 실행할 때마다 떠 있던 Workbench 서버를 끄고, 새 버전이 배포됐으면 받은 뒤(update.ps1) 새로 띄운다
#  - 서버(v0.21.0~): Node 서버(node\server\main.js). Node.js는 설치하지 않고 처음 한 번 공식 사이트에서 받아 PC별 폴더에 둔다(node\run_win.ps1)
#    Node를 못 받거나 Node 서버가 뜨지 않으면 예전 서버(guide_server.ps1)로 띄운다. 예전 서버로 고정하려면 PC별 폴더에 server_mode.txt = ps
#  - 서버 끄기: 브라우저의 Workbench 탭을 모두 닫으면 3초 뒤 저절로 꺼진다(백그라운드 감시가 동작 중이면 켜 둔다)
#  - 기록: %LOCALAPPDATA%\UX_AI_TEST_Workbench\server.log (지난 실행은 server.prev.log)
#  - 예비 서버로 넘어가면(2026-12-22): 까닭을 workbench\.fallback.json에 적고(예비 서버가 감시 상태로 공유), 뒤에서 -Recover로 이 스크립트를 하나 더 돌려
#    Node 서버가 다른 포트에서 뜨는지 때때로 시험한다. 뜨면 처리 중이 아닐 때 Node 서버로 바꾼다(예전에는 사람이 다시 실행할 때까지 말없이 예비 서버로 남았다)
param([switch]$Restarted, [switch]$Recover, [int]$SrvPid = 0)
$Root = Split-Path $PSScriptRoot -Parent
$Port = 8765
$LogDir = Join-Path $env:LOCALAPPDATA 'UX_AI_TEST_Workbench'
if (-not (Test-Path $LogDir)) { New-Item -ItemType Directory -Force $LogDir | Out-Null }
$Log = Join-Path $LogDir 'server.log'
$Utf8 = New-Object Text.UTF8Encoding $false
$Fall = Join-Path $Root 'workbench\.fallback.json'
$MainJs = Join-Path $Root 'node\server\main.js'
function Note-Launch([string]$t) { try { Add-Content -Path (Join-Path $LogDir 'launch.log') -Value ((Get-Date).ToString('s') + ' ' + $t) -Encoding UTF8 } catch {} }
function Read-Json([string]$f) { try { return ([IO.File]::ReadAllText($f, $Utf8) | ConvertFrom-Json) } catch { return $null } }
function Node-Exe { return (Join-Path $LogDir ('node\' + ([IO.File]::ReadAllText((Join-Path $Root 'node\NODE_VERSION'))).Trim() + '\node.exe')) }
function Get-NodeExe {
  try { $d = Start-Process powershell -WindowStyle Hidden -PassThru -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File "' + (Join-Path $Root 'node\run_win.ps1') + '" -NoStart'); if (-not $d.WaitForExit(300000)) { $d.Kill() } } catch {}
}
# 기록 파일의 마지막 오류 한 줄(공유되므로 사용자 폴더 이름은 ~로 바꾼다)
function Last-Err([string]$f) {
  try {
    $x = @([IO.File]::ReadAllLines($f, $Utf8) | Where-Object { $_ -match '오류|포트|Error' }) | Select-Object -Last 1
    if ($x) { $x = ([string]$x).Trim().Replace($env:USERPROFILE, '~'); return $x.Substring(0, [Math]::Min(200, $x.Length)) }
  } catch {}
  return ''
}

# ── 예비 서버에서 Node 서버로 돌아가기(-Recover): 예비 서버($SrvPid)가 떠 있는 동안만 돈다 ──
if ($Recover) {
  function Is-Up { return [bool](Get-Process -Id $SrvPid -ErrorAction SilentlyContinue) }
  function Is-Busy {   # 처리 중에 서버를 바꾸면 그 사이 Claude의 저장이 실패한다
    $a = Read-Json (Join-Path $Root 'workbench\.agent.json')
    try { if ($a -and [string]$a.status -eq 'working' -and ((Get-Date) - [datetime]$a.at).TotalSeconds -lt 150) { return $true } } catch {}
    foreach ($n in 'edit_requests.json', 'jobs.json') {
      $j = Read-Json (Join-Path $Root ('workbench\' + $n))
      if ($j -and @($j.items | Where-Object { $_ -and [string]$_.status -eq '진행 중' }).Count) { return $true }
    }
    return $false
  }
  function Test-Node {   # 다른 포트 · 읽기 전용으로 띄워 응답하는지만 본다(데이터는 바꾸지 않는다)
    $exe = Node-Exe; if (-not (Test-Path $exe)) { Get-NodeExe }; if (-not (Test-Path $exe)) { return $false }
    Remove-Item Env:UXAI_LAUNCH -ErrorAction SilentlyContinue
    $pp = 8799; $ok = $false; $p = $null
    try {
      $p = Start-Process $exe -WindowStyle Hidden -PassThru -WorkingDirectory $Root -ArgumentList @(('"' + $MainJs + '"'), '--port', $pp, '--root', ('"' + $Root + '"'), '--readonly', '--log', ('"' + (Join-Path $LogDir 'node_test.log') + '"'))
      for ($i = 0; $i -lt 60 -and -not $p.HasExited; $i++) {
        Start-Sleep -Seconds 1
        try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 5 "http://127.0.0.1:$pp/api/projects"; if ($r.Content -match '"defaultKey"' -and -not $p.HasExited) { $ok = $true; break } } catch {}
      }
    } catch {} finally { if ($p -and -not $p.HasExited) { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue } }
    return $ok
  }
  $wait = 180
  while ($true) {
    for ($i = 0; $i -lt $wait; $i += 5) { Start-Sleep -Seconds 5; if (-not (Is-Up)) { exit 0 } }
    if (-not (Test-Node)) { $wait = 1800; continue }   # 아직 안 됨: 30분 뒤 다시
    while (Is-Busy) { Start-Sleep -Seconds 15; if (-not (Is-Up)) { exit 0 } }
    if (-not (Is-Up)) { exit 0 }
    Note-Launch 'Node 서버가 다시 떠 예비 서버에서 바꿈'
    Start-Process powershell -WindowStyle Hidden -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File "' + $MyInvocation.MyCommand.Path + '" -Restarted'); exit 0
  }
}

# 실행 중 화면: 서버가 뜨기 전에 바로 브라우저로 pages\Loading.html(file://)을 연다. 지금 단계를 workbench\.launch_progress.js에 쓰면 그 화면이 1초마다 읽어 보여 주고,
#  서버가 응답하면 그 화면이 /start로 넘어간다(여기서 브라우저를 다시 열지 않는다)
$Prog = Join-Path $Root 'workbench\.launch_progress.js'
function Prog([string]$step, [string]$text = '', [string]$err = '') {
  $o = [ordered]@{ step = $step; text = $text; error = $err; at = (Get-Date).ToString('s') }
  try { [IO.File]::WriteAllText($Prog, 'window.WB_LAUNCH = ' + ($o | ConvertTo-Json -Compress) + ';', (New-Object Text.UTF8Encoding $false)) } catch {}
}
$Loading = Join-Path $Root 'pages\Loading.html'
if (-not $Restarted) { Prog 'stop'; Remove-Item $Fall -Force -ErrorAction SilentlyContinue }
# 떠 있던 Workbench 서버(예전 PowerShell 서버 · Node 서버) 끄기 — 실행 중 화면은 끈 뒤에 연다(먼저 열면 끄기 전 서버로 넘어가 버린다)
Get-CimInstance Win32_Process -Filter "Name='powershell.exe' or Name='pwsh.exe' or Name='node.exe'" |
  Where-Object { $_.ProcessId -ne $PID -and ($_.CommandLine -like '*-File*guide_server.ps1*' -or ($_.CommandLine -like '*node*server*main.js*' -and $_.CommandLine -like "*--port $Port*")) } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 500
if (-not $Restarted -and (Test-Path $Loading)) { Start-Process $Loading }

# 자동 업데이트: 관리자가 배포한 새 버전이 있으면 받아서 프로그램 파일을 바꾼다(workbench/update.ps1)
#  인터넷 · 로그인 문제로 안 되면 지금 버전으로 실행한다. 처음 받을 때만 오래 걸릴 수 있어 최대 5분 기다린다
#  업데이트로 이 스크립트가 바뀌었으면 새 스크립트로 다시 시작한다(바뀐 실행 방법이 바로 적용되게)
Prog 'update'
$me = $MyInvocation.MyCommand.Path
$h0 = (Get-FileHash $me -Algorithm SHA256).Hash
$upd = Join-Path $PSScriptRoot 'update.ps1'
if (-not $Restarted -and (Test-Path $upd)) {
  try { $u = Start-Process powershell -WindowStyle Hidden -PassThru -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File "' + $upd + '"'); if (-not $u.WaitForExit(300000)) { $u.Kill() } } catch {}   # 5분(2026-12-04: 2분에서 끊으면 파일을 반쯤 바꾼 채 서버가 떴다)
  if ((Test-Path $me) -and (Get-FileHash $me -Algorithm SHA256).Hash -ne $h0) {
    Start-Process powershell -WindowStyle Hidden -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File "' + $me + '" -Restarted'); exit 0
  }
}

# 서버에 이번 실행만의 값을 넘기고, 서버가 포트를 잡은 뒤 PC별 폴더에 그 값을 적었는지 본다(node/server/main.js launched).
#  예전에는 8765에서 정해진 글자만 답하면 Workbench로 보고 열어, 같은 PC의 다른 계정이 가짜 로그인 화면을 띄울 수 있었다(2026-12-22 보안 점검 5번 F53)
$Token = [guid]::NewGuid().ToString('N'); $env:UXAI_LAUNCH = $Token; $Ready = Join-Path $LogDir 'server_ready.txt'
Remove-Item $Ready -Force -ErrorAction SilentlyContinue
$script:Srv = $null
function Is-Mine([switch]$Ps) {
  if ($Ps) { return ($script:Srv -and -not $script:Srv.HasExited) }   # 예전 서버는 포트를 못 잡으면 바로 끝난다
  try { return ([IO.File]::ReadAllText($Ready)).Trim() -eq $Token } catch { return $false }
}
function Wait-Up([int]$sec, [switch]$Ps) {
  $end = (Get-Date).AddSeconds($sec)
  while ((Get-Date) -lt $end) {
    Start-Sleep -Milliseconds 250
    if ($script:Srv -and $script:Srv.HasExited) { return $false }   # 바로 꺼졌으면 더 기다리지 않는다
    try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 1 "http://localhost:$Port/api/projects"; if ($r.Content -match '"defaultKey"' -and (Is-Mine -Ps:$Ps)) { return $true } } catch {}
  }
  return $false
}
function Start-PsServer {
  $script:Srv = Start-Process powershell -WindowStyle Hidden -PassThru -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + (Join-Path $Root 'guide_server.ps1') + '"'), '-Port', $Port, '-LogFile', ('"' + $Log + '"'))
}

# 서버 고르기: 기본 Node. server_mode.txt = ps면 예전 서버
$mode = 'node'; $mf = Join-Path $LogDir 'server_mode.txt'
if (Test-Path $mf) { if (([IO.File]::ReadAllText($mf)).Trim().ToLower() -eq 'ps') { $mode = 'ps' } }
$runNode = Join-Path $Root 'node\run_win.ps1'
$ok = $false; $why = ''; $detail = ''
if ($mode -eq 'ps') { $why = '예비 서버를 쓰도록 정해 둠(server_mode.txt)' }
elseif (-not (Test-Path $runNode)) { $mode = 'ps'; $why = 'Node 실행 파일이 없음(node\run_win.ps1)' }
if ($mode -eq 'node') {
  $exe = Node-Exe
  if (-not (Test-Path $exe)) {
    Prog 'node' '처음 한 번 받는 중(약 40MB, 1~2분)'
    Get-NodeExe
  }
  Prog 'node'
  if (Test-Path $exe) {
    Prog 'start'
    # 두 번까지 띄워 본다(2026-12-22: 한 번 20초만 기다려, 켠 직후 느린 PC가 예비 서버로 넘어갔다). 바로 꺼지면 기다리지 않고 다음으로
    foreach ($sec in 45, 30) {
      $script:Srv = Start-Process $exe -WindowStyle Hidden -PassThru -WorkingDirectory $Root -ArgumentList @(('"' + $MainJs + '"'), '--port', $Port, '--root', ('"' + $Root + '"'), '--log', ('"' + $Log + '"'))
      $null = $script:Srv.Handle   # 잡아 두지 않으면 꺼진 뒤 종료 코드를 읽지 못한다
      $ok = Wait-Up $sec
      if ($ok) { break }
      if ($script:Srv.HasExited) { $why = "Node 서버가 바로 꺼짐(종료 코드 $($script:Srv.ExitCode))" }
      else { $why = "Node 서버가 $($sec)초 안에 응답하지 않음"; Stop-Process -Id $script:Srv.Id -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 500 }
      $detail = Last-Err $Log
      try { Copy-Item $Log (Join-Path $LogDir 'server.node-fail.log') -Force } catch {}   # 예비 서버가 server.log를 새로 써서 까닭이 사라지던 것
      Note-Launch ($why + $(if ($detail) { ' - ' + $detail }))
    }
  } else { $why = 'Node를 받지 못함'; Note-Launch $why }
}
if ($ok) { Remove-Item $Fall -Force -ErrorAction SilentlyContinue }
else {
  Prog 'start' '예전 서버로 시작'; Note-Launch ('예비 서버로 띄움: ' + $why)
  # 돌아가기를 시험해 바꿨는데 또 안 된 횟수(tries): 3번이면 더 바꾸지 않는다(서버가 계속 껐다 켜지지 않게). 사람이 직접 실행하면 0부터
  $old = Read-Json $Fall; $tries = 0; if ($Restarted -and $old) { $tries = [int]$old.tries + 1 }
  try { [IO.File]::WriteAllText($Fall, ([ordered]@{ at = (Get-Date).ToString('yyyy-MM-ddTHH:mm:sszzz'); reason = $why; detail = $detail; tries = $tries } | ConvertTo-Json), $Utf8) } catch {}
  Start-PsServer; $ok = Wait-Up 15 -Ps
  if ($ok -and $mode -eq 'node' -and $tries -lt 3) { Start-Process powershell -WindowStyle Hidden -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File "' + $MyInvocation.MyCommand.Path + '" -Recover -SrvPid ' + $script:Srv.Id) }
}
if ($ok) { Prog 'open'; if (-not (Test-Path $Loading)) { Start-Process "http://localhost:$Port/start" }; exit 0 }   # 실행 중 화면이 /start로 넘어간다
Prog 'start' '' ('Workbench 서버를 시작하지 못했습니다. 다시 실행해 보고, 그래도 안 되면 기록 파일을 담당자에게 보내 주세요: ' + $Log)

Add-Type -AssemblyName PresentationFramework
[System.Windows.MessageBox]::Show("Workbench 서버를 시작하지 못했습니다.`n다시 실행해 보고, 그래도 안 되면 기록 파일을 담당자에게 보내 주세요.`n`n$Log", 'Figma AI Run', 'OK', 'Warning') | Out-Null
if (Test-Path $Log) { Start-Process notepad.exe -ArgumentList ('"' + $Log + '"') }
exit 1
