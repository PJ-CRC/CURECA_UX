# 체험판 실행(개발 PC, 2026-12-01) - 「Figma AI Run 체험판.bat」이 부른다. 배포에는 넣지 않는다
#  - dist\UX_AI_TEST_Workbench_Demo_v{VERSION}_Windows.zip을 %LOCALAPPDATA%\UX_AI_TEST_Workbench_Demo\app에 풀고 그 안의 Figma AI Run.bat을 실행한다
#  - 체험판은 포트 8766 · 설정 폴더 UX_AI_TEST_Workbench_Demo라 실제 Workbench(8765)와 동시에 켜진다(서로 끄지 않음)
#  - 압축이 없거나 프로그램 파일(pages · node · docs\claude · tools\demo_seed)이 압축보다 새로우면 먼저 release.ps1 -Demo로 다시 만든다
#  - 풀 때는 덮어쓰기만 한다(체험판에서 만든 요청 · 이력은 남음). 처음부터 다시 보려면 app 폴더를 지우고 실행
$ErrorActionPreference = 'Stop'
$Src = Split-Path $PSScriptRoot -Parent
Add-Type -AssemblyName System.Windows.Forms
function Fail($m) { [System.Windows.Forms.MessageBox]::Show($m, '체험판 실행', 'OK', 'Error') | Out-Null; exit 1 }
try {
  $ver = ([IO.File]::ReadAllText((Join-Path $Src 'VERSION'))).Trim()
  $zip = Join-Path $Src "dist\UX_AI_TEST_Workbench_Demo_v${ver}_Windows.zip"
  $newest = Get-ChildItem -Recurse -File (Join-Path $Src 'pages'), (Join-Path $Src 'node'), (Join-Path $Src 'docs\claude'), (Join-Path $Src 'figma_plugin'), (Join-Path $Src 'workbench\*.ps1'), (Join-Path $Src 'tools\release.ps1'), (Join-Path $Src 'tools\demo_seed'), (Join-Path $Src 'CLAUDE.md') -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -notlike '*\demo_seed\files\*' } | Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if (-not (Test-Path $zip) -or ($newest -and $newest.LastWriteTime -gt (Get-Item $zip).LastWriteTime)) {
    & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Src 'tools\release.ps1') -Version $ver -Demo | Out-Null
    if ($LASTEXITCODE -or -not (Test-Path $zip)) { Fail "체험판 압축을 만들지 못했습니다.`n$zip" }
  }
  $Base = Join-Path $env:LOCALAPPDATA 'UX_AI_TEST_Workbench_Demo'
  $App = Join-Path $Base 'app'
  $mark = Join-Path $Base 'app_zip.txt'
  $sig = "$zip|$((Get-Item $zip).LastWriteTime.Ticks)"
  $old = ''; if (Test-Path $mark) { $old = ([IO.File]::ReadAllText($mark)).Trim() }
  if ($old -ne $sig -or -not (Test-Path (Join-Path $App 'Figma AI Run.bat'))) {
    # 떠 있는 체험판 서버(8766)를 먼저 끈다(파일을 덮어쓰려면)
    Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -like '*main.js*' -and $_.CommandLine -like '*--port 8766*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
    $tmp = Join-Path $Base '_unzip'
    if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
    New-Item -ItemType Directory -Force $tmp | Out-Null
    Expand-Archive -Force $zip $tmp
    New-Item -ItemType Directory -Force $App | Out-Null
    Copy-Item -Recurse -Force (Join-Path $tmp 'UX_AI_TEST_Workbench_Demo\*') $App
    Remove-Item -Recurse -Force $tmp
    [IO.File]::WriteAllText($mark, $sig, (New-Object Text.UTF8Encoding $false))
  }
  # 안전장치: 체험판이 8766이 아니면 실행하지 않는다(8765면 실제 Workbench 서버를 끄고 그 자리에 뜬다 - 2026-12-01 실제로 있었던 일)
  $lw = [IO.File]::ReadAllText((Join-Path $App 'workbench\launch_win.ps1'))
  if ($lw -notmatch '\$Port = 8766') { Fail "풀어 둔 체험판이 포트 8766이 아니라 실행하지 않았습니다(실제 Workbench가 꺼지지 않게).`n$App 폴더를 지우고 다시 실행하세요." }
  Start-Process -FilePath (Join-Path $App 'Figma AI Run.bat') -WorkingDirectory $App -WindowStyle Hidden
} catch { Fail ("체험판을 실행하지 못했습니다.`n" + $_.Exception.Message) }
