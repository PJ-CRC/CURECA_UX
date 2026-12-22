# 배포 · 설치 파일 만들기 (관리자 PC, 윈도우)
#   powershell -ExecutionPolicy Bypass -File tools\release.ps1 -Version 0.1.0 [-Publish]
#  - VERSION을 고치고, -Zip이면(또는 -Publish 없이 돌리면) 프로그램 파일 목록으로 설치용 압축 2개를 만든다: dist\UX_AI_TEST_Workbench_v{버전}_Windows.zip · _Mac.zip
#    2026-11-30부터 배포(-Publish) 때는 압축을 만들지 않는다. 새 사람에게 줄 압축이 필요할 때만 -Zip을 붙인다(요청 시)
#  - -Publish: 같은 파일을 workbench/git_remote.txt 저장소의 release 브랜치에 올리고 태그 v{버전}을 단다(.release 작업 폴더 사용).
#    모든 작업자 PC가 다음 실행 때 이 버전으로 자동 업데이트한다(workbench/update.ps1 · update.sh). 사용자가 「배포」를 요청할 때만 쓴다
#  - 압축에는 이 버전이 이미 적용됐다고 적어 둬(workbench/.update.json) 새로 설치한 PC가 처음 실행할 때 다시 받지 않는다
#  - 개인 데이터는 빈 상태로 넣는다(수정 요청 목록). 작업 이력(.history) · 설정은 넣지 않는다
#  - 올리는 곳: 기본은 git_remote.txt. -Remote로 다른 저장소에 올릴 수 있다(저장소를 옮길 때 옛 저장소에 마지막 배포). -NoZip이면 압축은 만들지 않는다(-Publish만이면 기본으로 만들지 않음)
#  - PJ-CRC/CURECA_UX는 이 PC의 Deploy key(~/.ssh/config의 Host github-uxai)로 올린다. release · 태그는 보호 규칙(Rulesets)이 있어 Deploy key만 올릴 수 있다
#  - 원격에 release가 없으면(새 저장소) 예전 이력 없이 새로 시작한다
#  - 순서: develop에 커밋 · 푸시한 코드로만 배포한다. -Publish는 ① 커밋 안 한 변경이 없고 ② VERSION이 배포 버전과 같고(커밋돼 있어야 함)
#    ③ 지금 브랜치가 원격보다 앞서 있지 않을 때만 진행한다(아니면 멈춘다). -Publish 없이(압축만) 돌리면 VERSION을 고친다
#  - -Demo(2026-12-01): 외부에 줄 체험판 압축만 만든다(dist\UX_AI_TEST_Workbench_Demo_v{버전}_Windows.zip · _Mac.zip). 배포 · VERSION은 건드리지 않는다
#    깃 동기화 · 깃허브 연결 · 자동 업데이트 없음(git_remote.txt 빼고 workbench/demo.flag), PC별 설정 폴더도 따로(UX_AI_TEST_Workbench_Demo — 같은 PC의 실제 Workbench와 섞이지 않게)
#    회사 · 사람 이름은 글자를 바꿔 넣고(CURECA → DEMO 등, 아래 $demoRep), 변경 이력 · 릴리즈 노트는 체험판 안내로. 최고관리자 계정은 -DemoUser · -DemoPw(기본 brex / 1234)
param([Parameter(Mandatory = $true)][string]$Version, [switch]$Publish, [string]$OutDir = '', [string]$Remote = '', [switch]$NoZip, [switch]$Zip, [switch]$Demo, [string]$DemoUser = 'brex', [string]$DemoPw = '1234')
$ErrorActionPreference = 'Stop'
if ($Version -notmatch '^\d+\.\d+\.\d+$') { throw "버전 형식: 0.1.0 (받은 값: $Version)" }
if ($Demo -and $Publish) { throw '-Demo는 압축만 만듭니다. -Publish와 함께 쓰지 않습니다.' }
$Src = Split-Path $PSScriptRoot -Parent
if (-not $OutDir) { $OutDir = Join-Path $Src 'dist' }
$Utf8 = New-Object Text.UTF8Encoding $false
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
function G { $out = & git @args 2>&1 | ForEach-Object { "$_" }; $script:code = $LASTEXITCODE; return (($out | Where-Object { $_ }) -join "`n").Trim() }
if ($Publish) {
  # develop 먼저: 커밋 · 푸시하지 않은 코드는 배포하지 않는다
  $ErrorActionPreference = 'Continue'
  $dirty = G -C $Src status --porcelain
  if ($dirty) { throw "커밋하지 않은 변경이 있어 배포하지 않습니다. 릴리즈 노트(RELEASE_NOTES.md) · VERSION까지 develop에 커밋 · 푸시한 뒤 다시 배포하세요.`n$dirty" }
  $cur = ([IO.File]::ReadAllText((Join-Path $Src 'VERSION'))).Trim()
  if ($cur -ne $Version) { throw "VERSION($cur)이 배포 버전($Version)과 다릅니다. VERSION을 $Version 으로 고쳐 커밋 · 푸시한 뒤 배포하세요." }
  $br = G -C $Src rev-parse --abbrev-ref HEAD
  G -C $Src fetch -q origin "refs/heads/${br}:refs/remotes/origin/$br" | Out-Null
  if ($code) { throw "원격의 $br 브랜치를 확인하지 못했습니다. 먼저 푸시하세요." }
  $ahead = G -C $Src rev-list --count "refs/remotes/origin/$br..HEAD"
  if ($ahead -ne '0') { throw "$br 에 푸시하지 않은 커밋이 $ahead 개 있습니다. 먼저 푸시한 뒤 배포하세요." }
  Write-Host "  $br $(G -C $Src rev-parse --short HEAD) (원격과 같음)으로 배포합니다."
  $ErrorActionPreference = 'Stop'
} elseif (-not $Demo) {
  [IO.File]::WriteAllText((Join-Path $Src 'VERSION'), "$Version`n", $Utf8)
}

# ── 프로그램 파일 목록 ──
# 화면 파일(html · appnav · common.js)은 pages/ 폴더째 넣는다(아래 폴더 목록). 주소는 그대로이고 서버가 pages/에서 찾는다
$files = 'VERSION','Figma AI Run.bat','Figma AI Run (Terminal).command','guide_server.ps1','guide_server_mac.pl',
  'Common_UX_Changelog.md','RELEASE_NOTES.md','CLAUDE.md','README.md','.claude\launch.json','tools\google-sheet-bridge.gs','tools\app_icon\FigmaAIRun.ico','tools\app_icon\icon_1024.png'
$wb = 'edit_requests.json','watch_requests.ps1','watch_requests.pl','agent.ps1','agent.pl','launch_win.ps1','history_sync.ps1','history_sync.sh','github_login.ps1','github_login.sh','update.ps1','update.sh','git_remote.txt','usage.ps1','usage.pl','pricing.json','removed_files.txt'
$list = New-Object System.Collections.Generic.List[string]
foreach ($f in $files) { $list.Add($f) }
foreach ($f in $wb) { $list.Add("workbench\$f") }
# 프로토타입 · 프로젝트(Figma 파일)는 PC마다 따로라 넣지 않는다(기본 프로젝트 · 예시 프로토타입 없음)
# 배포에서 뺄 docs 파일이 생기면 여기 정규식에 더한다
$skip = '^node[\\/]tools[\\/]'   # 배포에서 뺄 파일: Node 서버 비교 시험 도구(개발 PC 전용)
# .claude는 launch.json(위 목록)과 배포본 전용 settings.json(아래)만 넣는다(2026-12-08 점검: 폴더째 넣어 나중에 생길 settings.json · worktrees 등이 확인 없이 모든 PC로 퍼질 수 있었다)
foreach ($d in 'pages','node','docs','figma_plugin','Figma AI Run.app') {
  Get-ChildItem -LiteralPath (Join-Path $Src $d) -Recurse -File -Force | Where-Object { $_.Name -ne 'settings.local.json' } | ForEach-Object { $rel = $_.FullName.Substring($Src.Length + 1); if ($rel -notmatch $skip) { $list.Add($rel) } }
}
# 내용을 바꿔 넣는 파일: 수정 요청은 PC마다 따로 쌓이므로 빈 목록(저장소에 없어도 된다), README는 브랜치 안내 줄을 release용으로
$readme = [IO.File]::ReadAllText((Join-Path $Src 'README.md'), $Utf8) -replace '(?m)^<!-- branch-line -->.*$', '<!-- branch-line -->> **이 브랜치: `release`** — 배포본. 직접 고치지 않는다. 작업자 PC가 자동 업데이트로 받는다.'
$override = @{ 'workbench\edit_requests.json' = $Utf8.GetBytes('{"version":1,"items":[]}'); 'README.md' = $Utf8.GetBytes($readme) }
# 배포본에만 .claude/settings.json(2026-12-15): 다른 PC의 Claude가 프로그램 · 규칙 파일을 Edit · Write로 고치지 못하게 막는다
#  (CLAUDE.md 「프로그램 · 규칙 파일은 개발 PC에서만 고친다」 - 고칠 내용은 개발 요청으로). 개발 PC(깃 작업 폴더)에는 이 파일이 없어 고칠 수 있다.
#  update 스크립트는 .claude/*를 없을 때만 놓으니, 이 파일을 바꿔도 이미 받은 PC에는 다시 덮어쓰지 않는다
$override['.claude\settings.json'] = [IO.File]::ReadAllBytes((Join-Path $Src 'tools\release-claude-settings.json')); $list.Add('.claude\settings.json')
foreach ($rel in $list) { if (-not $override.ContainsKey($rel) -and -not (Test-Path -LiteralPath (Join-Path $Src $rel))) { throw "없는 파일: $rel" } }
$macLaunch = $Utf8.GetBytes("{`n  `"version`": `"0.0.1`",`n  `"configurations`": [`n    {`n      `"name`": `"guide-sync`",`n      `"runtimeExecutable`": `"bash`",`n      `"runtimeArgs`": [`"node/run_mac.sh`", `"--port`", `"8765`"],`n      `"port`": 8765`n    }`n  ]`n}`n")

# ── 체험판(-Demo): 뺄 파일 · 바꿔 넣을 파일 · 글자 바꾸기 ──
$demoRep = @()
if ($Demo) {
  foreach ($x in 'workbench\git_remote.txt', 'docs\Workbench_Setup_Other_PC.md') { [void]$list.Remove($x) }
  # 매뉴얼 · 소개 그림은 실제 화면이라 직원 이름 · 메일 · 고객 화면 · Figma 주소가 보인다 - 그림은 글자를 바꿀 수 없으니 뺀다(2026-12-22 보안 점검 5번 F46)
  [void]$list.RemoveAll([Predicate[string]] { param($p) $p -match '^docs[\\/](manual|introduction)[\\/].*\.(png|jpe?g|gif|webp|pdf)$' })
  $now = (Get-Date).ToString('yyyy-MM-ddTHH:mm:ss') + '+09:00'
  # 최고관리자 계정: 서버와 같은 PBKDF2-SHA256(100000회, 32바이트, base64) - 원문은 넣지 않는다
  $salt = New-Object byte[] 16; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($salt)
  $kdf = New-Object Security.Cryptography.Rfc2898DeriveBytes($Utf8.GetBytes($DemoPw), $salt, 100000, [Security.Cryptography.HashAlgorithmName]::SHA256)
  $acct = [ordered]@{ id = $DemoUser; name = '최고관리자'; admin = $true; active = $true; createdAt = $now; createdBy = ''; salt = [Convert]::ToBase64String($salt); iter = 100000; hash = [Convert]::ToBase64String($kdf.GetBytes(32)); pwAt = $now; updatedAt = $now }
  $override[".history\accounts\$DemoUser.json"] = $Utf8.GetBytes(($acct | ConvertTo-Json))
  $override['workbench\demo.flag'] = $Utf8.GetBytes("체험판(tools\release.ps1 -Demo, $now): 깃 동기화 · 깃허브 연결 · 자동 업데이트를 하지 않는다`n")
  $override['Common_UX_Changelog.md'] = $Utf8.GetBytes("# 변경 이력`n`n체험판에는 예전 변경 기록이 없습니다. 「변경 이력」 메뉴에 이 PC에서 한 작업이 쌓입니다.`n")
  $override['RELEASE_NOTES.md'] = $Utf8.GetBytes("# Workbench 체험판 v$Version`n`n기능을 둘러보기 위한 체험판입니다.`n`n- 작업 이력은 이 PC에만 저장합니다(깃 공유 없음).`n- 자동 업데이트가 없습니다. 새 체험판은 새 압축으로 받습니다.`n- 처음 로그인: 아이디 $DemoUser (비밀번호는 받은 안내 참고). 로그인 뒤 「내 정보」에서 비밀번호를 바꿀 수 있습니다.`n")
  $override['README.md'] = $Utf8.GetBytes("# Figma AI Run · Workbench 체험판 v$Version`n`nFigma 파일을 프로젝트 단위로 다루는 Workbench(수정 요청 · Claude 반영 · 캡처 · 작업 이력 · UX 문서 · 프로토타입)의 체험판입니다.`n`n## 시작하기`n`n1. 압축을 풀고 윈도우는 ``Figma AI Run.bat``, 맥은 ``Figma AI Run.app``을 실행합니다.`n2. 열린 브라우저에서 로그인합니다(아이디 $DemoUser).`n3. 「시작 안내」 1 ~ 5단계(이름 · Figma 설치 · 작업할 Figma 링크 · Figma 연결 · Claude 연결)를 따라 합니다.`n`n## 체험판에서 다른 점`n`n- 작업 이력은 이 PC에만 저장합니다(깃허브 공유 · 연결 없음).`n- 자동 업데이트가 없습니다.`n- 실제로 Figma를 고치려면 본인 Figma 계정(작업 파일 편집 권한)과 Claude Code(Claude 계정)가 필요합니다.`n")
  # 예시 데이터(가상 제품 ParkOps - UX 문서 · 변경 이력 · 사용량 · 회의록 · 프로토타입): tools\demo_seed\files\ 아래를 설치 폴더 같은 경로로(만드는 법 tools\demo_seed\make.js)
  #  만들 때마다 날짜를 오늘 기준으로 다시 잡는다(node: PATH, 없으면 Workbench가 깐 것)
  $nodeExe = (Get-Command node -ErrorAction SilentlyContinue | Select-Object -First 1).Source
  if (-not $nodeExe) { $nodeExe = Get-ChildItem (Join-Path $env:LOCALAPPDATA 'UX_AI_TEST_Workbench\node') -Recurse -Filter node.exe -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName }
  if (-not $nodeExe) { throw '예시 데이터를 만들 node를 찾지 못했습니다.' }
  & $nodeExe (Join-Path $Src 'tools\demo_seed\make.js') | Out-Null
  if ($LASTEXITCODE) { throw '예시 데이터 만들기(tools\demo_seed\make.js)가 실패했습니다.' }
  $seed = Join-Path $Src 'tools\demo_seed\files'
  if (Test-Path $seed) { Get-ChildItem -LiteralPath $seed -Recurse -File -Force | ForEach-Object { $override[$_.FullName.Substring($seed.Length + 1)] = [IO.File]::ReadAllBytes($_.FullName) } }
  foreach ($k in @($override.Keys)) { if (-not $list.Contains($k)) { $list.Add($k) } }
  # 글자 바꾸기(순서대로): 회사 저장소 · 팀 · 사람 이름, PC별 설정 폴더 이름
  $demoRep = @(@('PJ-CRC/CURECA_UX', 'example-org/DEMO_UX'), @('PJ-CRC', 'example-org'), @('sh94-hub', 'example-user'), @('CURECA', 'DEMO'), @('STAgora', 'SAMPLE'), @('서보경', '작업자'), @('정다예', '작업자'), @('이상헌', '작업자'), @('김목화', '작업자'), @('씨젠', '고객사'),
    @('1S5tPFtNn77FLcaVBvWFO-Z48St2NxovfOoldWf6jO1w', 'SHEET_ID'),   # 회사 일정 시트 ID · 직원 · 고객사 이름(2026-12-22 보안 점검 5번 F47)
    @('UX_AI_TEST_Workbench', 'UX_AI_TEST_Workbench_Demo'),
    # 포트 8766 · 플러그인 이름(2026-12-01): 같은 PC에서 실제 Workbench(8765)와 동시에 켜도 서로 끄거나 엉키지 않게(Figma AI Run 체험판.bat)
    @('8765', '8766'), @('"name": "Common UX Sync"', '"name": "Common UX Sync (체험판)"'), @('common-ux-color-sync-local', 'common-ux-color-sync-local-demo'))
}
$strict = New-Object Text.UTF8Encoding($false, $true)
# 체험판 글자 바꾸기: 글 파일(UTF-8로 읽히는 것)만, BOM은 그대로
function Demo-Bytes($rel, [byte[]]$b) {
  if (-not $demoRep.Count -or $rel -notmatch '\.(md|html?|js|css|ps1|sh|pl|bat|command|json|txt|gs|plist|csv|ya?ml)$') { return $b }
  $bom = $b.Length -ge 3 -and $b[0] -eq 0xEF -and $b[1] -eq 0xBB -and $b[2] -eq 0xBF
  try { $t = $strict.GetString($b, $(if ($bom) { 3 } else { 0 }), $b.Length - $(if ($bom) { 3 } else { 0 })) } catch { return $b }
  $o = $t; foreach ($p in $demoRep) { $o = $o.Replace($p[0], $p[1]) }
  if ($o -ceq $t) { return $b }
  $nb = $Utf8.GetBytes($o); if ($bom) { $nb = [byte[]](0xEF, 0xBB, 0xBF) + $nb }
  return [byte[]]$nb
}
# 체험판 전용 줄 빼기(2026-12-01): 체험판은 배포하지 않는다. 「DEMO-ONLY」가 든 줄은 배포(release 브랜치) · 일반 설치 압축에서 빼고, -Demo 압축에만 남긴다
function Strip-Demo($rel, [byte[]]$b) {
  if ($Demo -or $rel -notmatch '\.(md|html?|js|css|ps1|sh|pl|json|txt)$') { return $b }
  $bom = $b.Length -ge 3 -and $b[0] -eq 0xEF -and $b[1] -eq 0xBB -and $b[2] -eq 0xBF
  try { $t = $strict.GetString($b, $(if ($bom) { 3 } else { 0 }), $b.Length - $(if ($bom) { 3 } else { 0 })) } catch { return $b }
  if ($t.IndexOf('DEMO-ONLY') -lt 0) { return $b }
  $o = (($t -split "`n") | Where-Object { $_ -notmatch 'DEMO-ONLY' }) -join "`n"
  $nb = $Utf8.GetBytes($o); if ($bom) { $nb = [byte[]](0xEF, 0xBB, 0xBF) + $nb }
  return [byte[]]$nb
}
function Is-Exec($rel) { $r = $rel -replace '\\', '/'; return ($r -like '*.command' -or $r -like '*.pl' -or $r -like '*.sh' -or $r -like '*/Contents/MacOS/*') }

# ── release 브랜치에 올리기 ──
$sha = ''
if ($Publish) {
  $ErrorActionPreference = 'Continue'
  $url = $Remote; if (-not $url) { $url = ([IO.File]::ReadAllText((Join-Path $Src 'workbench\git_remote.txt'))).Trim() }
  if ($url -match '^https://github\.com/PJ-CRC/CURECA_UX(\.git)?/?$') { $url = 'git@github-uxai:PJ-CRC/CURECA_UX.git' }
  $R = Join-Path $Src '.release'
  if (-not (Test-Path (Join-Path $R '.git'))) { New-Item -ItemType Directory -Force $R | Out-Null; G -C $R init -q | Out-Null; G -C $R remote add origin $url | Out-Null }
  else { G -C $R remote set-url origin $url | Out-Null }
  G -C $R config core.autocrlf false | Out-Null; G -C $R config core.filemode false | Out-Null
  # 이름을 다 적는다(refs/heads/release): 같은 이름의 태그가 있으면 짧은 이름은 태그를 먼저 받는다(2026-12-22 보안 점검 5번 F55)
  $ls = G -C $R ls-remote --exit-code origin refs/heads/release
  if ($code -eq 0) {
    $rsha = ($ls -split '\s+')[0]
    G -C $R fetch -q --no-tags origin refs/heads/release | Out-Null
    if ($code -or (G -C $R rev-parse --verify FETCH_HEAD) -ne $rsha) { throw '원격 release를 받지 못했습니다(받은 커밋이 원격과 다름).' }
    G -C $R checkout -q -f -B release $rsha | Out-Null; if ($code) { throw '원격 release를 받지 못했습니다.' }
  }
  elseif ($code -eq 2) { G -C $R update-ref -d refs/heads/release | Out-Null; G -C $R symbolic-ref HEAD refs/heads/release | Out-Null }   # 이력 없이 새 release
  else { throw "저장소에 연결하지 못했습니다: $ls" }
  $tags = G -C $R ls-remote --tags origin "refs/tags/v$Version"
  if ($tags) { throw "v$Version은 이미 배포된 버전입니다. 버전을 올려 주세요." }
  # 작업 폴더를 비우고 이번 파일로 채운다(빠진 파일은 지워진다)
  Get-ChildItem -LiteralPath $R -Force | Where-Object { $_.Name -ne '.git' } | Remove-Item -Recurse -Force
  foreach ($rel in $list) {
    $dst = Join-Path $R $rel; $dir = Split-Path $dst -Parent
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
    $b = if ($override.ContainsKey($rel)) { $override[$rel] } else { [IO.File]::ReadAllBytes((Join-Path $Src $rel)) }; [IO.File]::WriteAllBytes($dst, (Strip-Demo $rel $b))
  }
  G -C $R add -A . | Out-Null
  foreach ($rel in $list) { if (Is-Exec $rel) { G -C $R update-index --chmod=+x -- ($rel -replace '\\', '/') | Out-Null } }
  # 커밋 작성자: 작업 폴더 저장소의 깃 사용자 (없으면 기본 이름)
  $nm = G -C $Src config user.name; if ($code -or -not $nm) { $nm = 'Workbench release' }
  $em = G -C $Src config user.email; if ($code -or -not $em) { $em = 'workbench@localhost' }
  $o = G -c "user.name=$nm" -c "user.email=$em" -C $R commit -q -m "v$Version"
  if ($code) { throw "커밋 실패: $o" }
  G -C $R tag -f "v$Version" | Out-Null   # 같은 버전을 다른 저장소에도 올릴 때 이번 커밋을 가리키게
  $o = G -C $R push -q origin refs/heads/release:refs/heads/release "refs/tags/v$Version"
  if ($code) { throw "올리기 실패: $o" }
  $sha = G -C $R rev-parse HEAD
  $ErrorActionPreference = 'Stop'
  Write-Host "  release 브랜치에 v$Version 배포: $sha"
}

# ── 설치용 압축 (윈도우 · 맥) ──
if (-not $Demo -and ($NoZip -or ($Publish -and -not $Zip))) { Write-Host '  설치 압축은 만들지 않았습니다(필요하면 -Zip).'; return }
if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Force $OutDir | Out-Null }
$top = 'UX_AI_TEST_Workbench'; $tag = ''; if ($Demo) { $top = 'UX_AI_TEST_Workbench_Demo'; $tag = '_Demo' }
foreach ($os in 'Windows', 'Mac') {
  $mac = $os -eq 'Mac'
  $zipFile = Join-Path $OutDir "UX_AI_TEST_Workbench${tag}_v${Version}_$os.zip"
  $items = @($list | Where-Object { -not ($mac -and ($_ -like '*.bat' -or $_ -like '*.ps1')) })
  $extra = @{}
  if ($mac) { $extra['.claude\launch.json'] = $macLaunch }
  # 이 버전이 이미 적용됐다고 적어 둔다(첫 실행 때 다시 받지 않게)
  if ($sha) { $extra['workbench\.update.json'] = $Utf8.GetBytes(([ordered]@{ checkedAt = ''; ok = $true; message = '설치한 버전'; version = $Version; appliedSha = $sha; appliedAt = ''; from = ''; to = '' } | ConvertTo-Json)) }
  if (Test-Path $zipFile) { Remove-Item $zipFile -Force }
  $fs = [IO.File]::Open($zipFile, 'Create'); $za = New-Object IO.Compression.ZipArchive($fs, [IO.Compression.ZipArchiveMode]::Create)
  $names = $items + @($extra.Keys | Where-Object { $items -notcontains $_ })
  foreach ($rel in $names) {
    $e = $za.CreateEntry($top + '/' + ($rel -replace '\\', '/'), [IO.Compression.CompressionLevel]::Optimal)
    $e.LastWriteTime = Get-Date
    $out = $e.Open()
    if ($extra.ContainsKey($rel)) { $b = $extra[$rel] }
    elseif ($override.ContainsKey($rel)) { $b = $override[$rel] }
    else { $b = [IO.File]::ReadAllBytes((Join-Path $Src $rel)) }
    $b = Strip-Demo $rel (Demo-Bytes $rel $b); $out.Write($b, 0, $b.Length)
    $out.Dispose()
  }
  $za.Dispose(); $fs.Dispose()
  # 중앙 디렉터리 고치기: 맥에서 풀 때 실행 권한이 남도록 version made by = Unix(3), 파일 모드(일반 644, 실행 755)
  $b = [IO.File]::ReadAllBytes($zipFile)
  $eocd = -1; for ($i = $b.Length - 22; $i -ge 0; $i--) { if ($b[$i] -eq 0x50 -and $b[$i + 1] -eq 0x4b -and $b[$i + 2] -eq 5 -and $b[$i + 3] -eq 6) { $eocd = $i; break } }
  $count = [BitConverter]::ToUInt16($b, $eocd + 10); $p = [int][BitConverter]::ToUInt32($b, $eocd + 16)
  for ($k = 0; $k -lt $count; $k++) {
    $nlen = [BitConverter]::ToUInt16($b, $p + 28); $xlen = [BitConverter]::ToUInt16($b, $p + 30); $clen = [BitConverter]::ToUInt16($b, $p + 32)
    $nm = [Text.Encoding]::UTF8.GetString($b, $p + 46, $nlen)
    $mode = 0x81A4; if (Is-Exec $nm) { $mode = 0x81ED }
    $b[$p + 5] = 3
    $attr = [BitConverter]::GetBytes([uint32]($mode * 65536)); for ($j = 0; $j -lt 4; $j++) { $b[$p + 38 + $j] = $attr[$j] }
    $p += 46 + $nlen + $xlen + $clen
  }
  [IO.File]::WriteAllBytes($zipFile, $b)
  Write-Host ("  {0}: 파일 {1}개, {2:N1} MB" -f (Split-Path $zipFile -Leaf), $count, ((Get-Item $zipFile).Length / 1MB))
}
