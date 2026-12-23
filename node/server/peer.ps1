# 연결한 프로그램이 이 계정의 것인지 묻는 도우미(peer.js가 띄움). 한 줄에 「번호 v6(0|1) 상대포트 서버포트」 → 「번호 1|0」. 서버가 꺼지면(입력이 닫히면) 끝난다
$ErrorActionPreference = 'Stop'
try { Add-Type -TypeDefinition ([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'uxpeer.cs'))) } catch { [Console]::Out.WriteLine('fail'); exit 1 }
[Console]::Out.WriteLine('ready')
while ($null -ne ($l = [Console]::In.ReadLine())) {
  $a = $l.Split(' '); if ($a.Count -ne 4) { continue }
  $r = $false; try { $r = [UxPeer]::Mine($a[1] -eq '1', [int]$a[2], [int]$a[3]) } catch { }
  [Console]::Out.WriteLine($a[0] + ' ' + $(if ($r) { '1' } else { '0' }))
}
