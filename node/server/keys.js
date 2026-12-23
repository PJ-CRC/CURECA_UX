'use strict';
// 복사 · 붙여넣기 옮기기의 키 누르기(2026-11-20, transfer mode paste).
//  Figma 플러그인은 파일끼리 복사할 수 없지만, 사람이 Figma에서 복사(Ctrl+C) · 붙여넣기(Ctrl+V)하면 컴포넌트 연결까지 그대로 옮겨진다.
//  그래서 이 PC 서버가 사람 대신 키를 누른다. 탭이 뒤에 있을 때 플러그인이 한 선택은 화면에 적용되지 않아(시험 2026-11-20),
//  탭을 앞으로 가져온 뒤 플러그인에게 「지금 골라 / 지금 준비해」 신호를 주고 답을 받은 다음 키를 누른다:
//   ① 탭 앞으로(figma://file/{키}) → 신호 copyReq → ① 플러그인이 다시 선택하고 selAt으로 답 → Ctrl+C → 클립보드에 ① 파일 Figma 데이터 확인
//   → ② 탭 앞으로 → 신호 pasteReq → ② 플러그인이 선택을 비우고 붙을 자리를 준비해 prepAt으로 답 → Ctrl+V. 붙은 화면 놓기는 ② 플러그인이 한다.
//  Figma 창이 맨 앞이 아니면 키를 보내지 않는다(다른 프로그램에 붙여넣지 않게). 실패하면 사람이 직접 누르면 된다(작업 note가 안내).
//  윈도우: PowerShell(-STA, user32 SendInput — SendKeys는 Figma에 들어가지 않았다). 탭을 앞으로 가져오면 캔버스를 한 번 클릭해 키보드 포커스를 맞춘다. 맥: open + osascript(「손쉬운 사용」 권한 필요). 순서는 같고, 클립보드는 내용 대신 바뀐 번호 · 형식만 본다(2026-12-23).
const fs = require('fs'), os = require('os'), path = require('path');
const { spawn } = require('child_process');
const { C } = require('./core');

let busy = false;

const PS = String.raw`
param([string]$Do, [string]$Key)
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type @"
using System; using System.Runtime.InteropServices;
public class WbKeys {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT p);
  public struct RECT { public int L, T, R, B; }
  public struct POINT { public int X, Y; }
  [StructLayout(LayoutKind.Sequential)] public struct KEYBDINPUT { public ushort wVk; public ushort wScan; public uint dwFlags; public uint time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Sequential)] public struct MOUSEINPUT { public int dx; public int dy; public uint mouseData; public uint dwFlags; public uint time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Explicit)] public struct U { [FieldOffset(0)] public MOUSEINPUT mi; [FieldOffset(0)] public KEYBDINPUT ki; }
  [StructLayout(LayoutKind.Sequential)] public struct INPUT { public uint type; public U u; }
  [DllImport("user32.dll")] public static extern uint SendInput(uint n, INPUT[] i, int size);
  [DllImport("user32.dll")] public static extern uint MapVirtualKey(uint c, uint t);
  // Ctrl + 글쇠(SendInput — SendKeys는 이 Windows에서 Figma에 들어가지 않았다, 2026-11-20 시험)
  public static uint Ctrl(ushort key) {
    INPUT[] a = new INPUT[4]; ushort[] vk = { 0x11, key, key, 0x11 }; uint[] fl = { 0, 0, 2, 2 };
    for (int i = 0; i < 4; i++) { a[i].type = 1; a[i].u.ki.wVk = vk[i]; a[i].u.ki.wScan = (ushort)MapVirtualKey(vk[i], 0); a[i].u.ki.dwFlags = fl[i]; }
    return SendInput(4, a, Marshal.SizeOf(typeof(INPUT)));
  }
  public static uint Tap(ushort key) {
    INPUT[] a = new INPUT[2]; uint[] fl = { 0, 2 };
    for (int i = 0; i < 2; i++) { a[i].type = 1; a[i].u.ki.wVk = key; a[i].u.ki.wScan = (ushort)MapVirtualKey(key, 0); a[i].u.ki.dwFlags = fl[i]; }
    return SendInput(2, a, Marshal.SizeOf(typeof(INPUT)));
  }
  // 사람이 키보드 · 마우스를 마지막으로 쓴 뒤 지난 시간(ms). 이 PC가 누른 키도 들어가지만 1.5초라 상관없다
  [StructLayout(LayoutKind.Sequential)] public struct LASTINPUTINFO { public uint cbSize; public uint dwTime; }
  [DllImport("user32.dll")] public static extern bool GetLastInputInfo(ref LASTINPUTINFO i);
  public static uint Idle() { LASTINPUTINFO i = new LASTINPUTINFO(); i.cbSize = (uint)Marshal.SizeOf(typeof(LASTINPUTINFO)); if (!GetLastInputInfo(ref i)) return 999999; return unchecked((uint)Environment.TickCount - i.dwTime); }
  // 왼쪽 클릭(지금 커서 자리)
  public static uint Click() {
    INPUT[] a = new INPUT[2]; a[0].type = 0; a[0].u.mi.dwFlags = 2; a[1].type = 0; a[1].u.mi.dwFlags = 4;
    return SendInput(2, a, Marshal.SizeOf(typeof(INPUT)));
  }
}
"@
[void][WbKeys]::SetProcessDPIAware()
# 캔버스에 키보드 포커스: Figma 창 가운데(캔버스)를 한 번 클릭하고 커서를 되돌린다 — 왼쪽 페이지 칸 등에 포커스가 있으면 Ctrl+C · V가 캔버스에 가지 않는다.
#  클릭으로 선택이 바뀌어도 괜찮다: 그 뒤 플러그인이 다시 고르거나(①) 선택을 비운다(②)
function FocusCanvas {
  $f = FigWin; if (-not $f) { return }
  $r = New-Object WbKeys+RECT; [void][WbKeys]::GetWindowRect($f.MainWindowHandle, [ref]$r)
  $old = New-Object WbKeys+POINT; [void][WbKeys]::GetCursorPos([ref]$old)
  [void][WbKeys]::SetCursorPos([int](($r.L + $r.R) / 2), [int]($r.T + ($r.B - $r.T) * 0.45))
  [void][WbKeys]::Click(); Start-Sleep -Milliseconds 300
  [void][WbKeys]::SetCursorPos($old.X, $old.Y)
}
function FigWin { Get-Process Figma -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1 }
function FigFront {
  $h = [WbKeys]::GetForegroundWindow(); $p = 0; [void][WbKeys]::GetWindowThreadProcessId($h, [ref]$p)
  try { return ((Get-Process -Id $p).ProcessName -eq 'Figma') } catch { return $false }
}
function Front {
  for ($i = 0; $i -lt 6; $i++) {
    if (FigFront) { return $true }
    $f = FigWin; if (-not $f) { return $false }
    if ([WbKeys]::IsIconic($f.MainWindowHandle)) { [void][WbKeys]::ShowWindow($f.MainWindowHandle, 9) }
    [void][WbKeys]::SetForegroundWindow($f.MainWindowHandle)
    Start-Sleep -Milliseconds 400
  }
  return (FigFront)
}
function ClipFig {
  try { $h = [System.Windows.Forms.Clipboard]::GetData('HTML Format') } catch { return '' }
  if (-not $h) { return '' }
  if ($h -notmatch '\(figma\)') { return '' }
  $m = [regex]::Match([string]$h, '\(figmeta\)([A-Za-z0-9+/=]+)\(/figmeta\)')
  if (-not $m.Success) { return 'any' }
  try { return [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($m.Groups[1].Value)) } catch { return 'any' }
}
# 옮기기 전 상태(맨 앞 창 · Figma 최소화 여부)를 적고, 끝나면 되돌린다(2026-11-20) — Figma가 뒤 · 최소화 상태로는 복사 · 붙여넣기가 안 되어(창에 키 메시지를 직접 보내도 반응 없음) 잠깐 앞으로 가져올 수밖에 없어서
if ($Do -eq 'state') {
  $f = FigWin; $fg = [WbKeys]::GetForegroundWindow()
  $min = 0; if ($f -and [WbKeys]::IsIconic($f.MainWindowHandle)) { $min = 1 }
  $isFig = 0; if (FigFront) { $isFig = 1 }
  'STATE ' + [int64]$fg + ' ' + $min + ' ' + $isFig; exit 0
}
if ($Do -eq 'restore') {
  $p = $Key.Split(','); $fg = [IntPtr][int64]$p[0]; $min = $p[1] -eq '1'; $wasFig = $p[2] -eq '1'
  $f = FigWin
  if ($min -and $f) { [void][WbKeys]::ShowWindow($f.MainWindowHandle, 6); Start-Sleep -Milliseconds 300 }
  if (-not $wasFig -and $fg -ne [IntPtr]::Zero) { [void][WbKeys]::SetForegroundWindow($fg) }   # 최소화한 뒤에도 쓰던 창을 앞으로(Windows가 아무 창이나 올리지 않게)
  'OK restored'; exit 0
}
# 손을 뗄 때까지(1.5초 동안 입력 없음) 기다린다. 멈추기를 볼 수 있게 8초씩 끊어 부른다(keys.js waitHands)
if ($Do -eq 'idle') {
  $end = (Get-Date).AddSeconds(8)
  while ((Get-Date) -lt $end) { if ([WbKeys]::Idle() -ge 1500) { 'OK idle'; exit 0 }; Start-Sleep -Milliseconds 150 }
  'ERR 사용 중'; exit 6
}
if (-not (FigWin)) { 'ERR Figma 데스크톱이 켜져 있지 않음'; exit 2 }
if ($Do -eq 'tab') {
  Start-Process ('figma://file/' + $Key); Start-Sleep -Milliseconds 2500
  if (-not (Front)) { 'ERR Figma 창을 맨 앞으로 가져오지 못함'; exit 3 }
  FocusCanvas
  'OK front'; exit 0
}
# 플러그인 없이 고르기: Esc로 선택을 비우고(tab이 캔버스를 클릭해 무엇이 골라졌을 수 있음) node-id 링크로 그 화면을 고른다(페이지 번호면 그 페이지로 감)
if ($Do -eq 'link') {
  if (-not (Front)) { 'ERR Figma 창이 맨 앞이 아님'; exit 3 }
  [void][WbKeys]::Tap(0x1B); Start-Sleep -Milliseconds 250; [void][WbKeys]::Tap(0x1B); Start-Sleep -Milliseconds 250
  Start-Process ('figma://file/' + $Key); Start-Sleep -Milliseconds 2500
  if (-not (Front)) { 'ERR Figma 창을 맨 앞으로 가져오지 못함'; exit 3 }
  'OK link'; exit 0
}
if (-not (Front)) { 'ERR Figma 창이 맨 앞이 아님'; exit 3 }
if ($Do -eq 'copy') {
  try { [System.Windows.Forms.Clipboard]::Clear() } catch {}
  [void][WbKeys]::Ctrl(0x43)
  $meta = ''
  for ($i = 0; $i -lt 20; $i++) { Start-Sleep -Milliseconds 300; $meta = ClipFig; if ($meta) { break } }
  if (-not $meta) { $fm = ''; try { $fm = ([System.Windows.Forms.Clipboard]::GetDataObject().GetFormats()) -join ',' } catch {}; 'ERR 복사한 Figma 데이터가 클립보드에 없음(형식: ' + $fm + ')'; exit 4 }
  if ($meta -ne 'any' -and $meta -match '"fileKey"\s*:\s*"([^"]+)"' -and $Matches[1] -ne $Key) { 'ERR 클립보드의 Figma 데이터가 ① 파일 것이 아님'; exit 5 }
  'OK copied'; exit 0
}
if ($Do -eq 'paste') { [void][WbKeys]::Ctrl(0x56); 'OK pasted'; exit 0 }
'ERR 알 수 없는 동작'; exit 9
`;

// 안내 창(2026-12-23): 옮기는 동안 화면 위 가운데에 뜬다. 포커스를 가져가지 않고 클릭도 그대로 지나가 복사 · 붙여넣기를 방해하지 않는다.
//  글은 파일(NOTE_FILE)로 바꾸고, until이 지나거나 파일이 없어지면 스스로 닫힌다(서버가 꺼져도 화면에 남지 않게)
const NOTE_PS = String.raw`
param([string]$File)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type -ReferencedAssemblies System.Windows.Forms, System.Drawing @"
using System; using System.Drawing; using System.Runtime.InteropServices; using System.Windows.Forms;
public class WbNote : Form {
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  public Label A = new Label(), B = new Label();
  protected override bool ShowWithoutActivation { get { return true; } }
  protected override CreateParams CreateParams { get { CreateParams p = base.CreateParams; p.ExStyle |= 0x08000000 | 0x00080000 | 0x00000080 | 0x00000020 | 0x00000008; return p; } }
  public WbNote() {
    FormBorderStyle = FormBorderStyle.None; ShowInTaskbar = false; StartPosition = FormStartPosition.Manual; AutoScaleMode = AutoScaleMode.None; Opacity = 0.995;
    A.TextAlign = B.TextAlign = ContentAlignment.MiddleCenter; A.ForeColor = B.ForeColor = Color.White; A.AutoSize = B.AutoSize = true;
    A.Font = new Font("Malgun Gothic", 15f, FontStyle.Bold); B.Font = new Font("Malgun Gothic", 11f); Controls.Add(A); Controls.Add(B);
  }
  public void Put(string a, string b, Color c, Rectangle s) {
    BackColor = c; A.Text = a; B.Text = b; B.Visible = b != "";
    int k = A.Font.Height, w = Math.Max(A.PreferredWidth, b == "" ? 0 : B.PreferredWidth) + k * 2, h = k / 2 + A.PreferredHeight + (b == "" ? 0 : B.PreferredHeight + k / 6) + k / 2;
    SetBounds(s.Left + (s.Width - w) / 2, s.Top + k * 3, w, h);
    A.Location = new Point((w - A.PreferredWidth) / 2, k / 2); B.Location = new Point((w - B.PreferredWidth) / 2, k / 2 + A.PreferredHeight + k / 6);
  }
}
"@
[void][WbNote]::SetProcessDPIAware()
$script:f = New-Object WbNote; $script:last = ''
function Tick {
  try { $o = [IO.File]::ReadAllText($File, [Text.Encoding]::UTF8) | ConvertFrom-Json } catch { if (-not (Test-Path $File)) { $script:f.Close() }; return }
  if ([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds() -gt [int64]$o.until) { $script:f.Close(); return }
  $k = $o.a + '|' + $o.b + '|' + $o.c; if ($k -eq $script:last) { return }; $script:last = $k
  $g = Get-Process Figma -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
  $s = if ($g) { [System.Windows.Forms.Screen]::FromHandle($g.MainWindowHandle) } else { [System.Windows.Forms.Screen]::PrimaryScreen }
  $script:f.Put([string]$o.a, [string]$o.b, [System.Drawing.ColorTranslator]::FromHtml([string]$o.c), $s.WorkingArea)
}
Tick; if ($script:last -eq '') { exit 0 }
$t = New-Object System.Windows.Forms.Timer; $t.Interval = 200; $t.Add_Tick({ Tick }); $t.Start()
[System.Windows.Forms.Application]::Run($script:f)
`;
const NOTE_FILE = path.join(os.tmpdir(), 'wb_paste_note_' + process.pid + '.json');
let noteProc = null, showing = 0;   // showing: 탭을 앞으로 가져오려고 기다리는 수(앞 단계가 끝나며 뒤 단계의 안내를 내리지 않게)
const NOTES = {
  wait: ['키보드 · 마우스에서 손을 떼면 옮기기를 시작합니다', '쓰고 계신 동안에는 기다립니다', '#8a5a00'],
  move: ['화면을 옮기는 중입니다', '끝날 때까지 키보드 · 마우스를 쓰지 마세요', '#b3261e'],
  place: ['붙여넣기가 끝났습니다. 자리를 잡는 중입니다', '화면이 잠깐 겹쳐 보입니다 - 되돌리기(Ctrl+Z)를 누르지 마세요', '#1f6f4a'],
  done: ['이제 키보드 · 마우스를 쓰셔도 됩니다', '결과는 Workbench에서 확인하세요', '#1f6f4a'],
};
function notice(kind, sec) {
  const n = NOTES[kind]; if (!n) return;
  if (kind === 'done' && !noteProc) return;
  if (C.isMac) { noteProc = kind === 'done' ? null : {}; run('osascript', ['-e', `display notification "${n[1]}" with title "${n[0]}"`], 5000); return; }
  try {
    fs.writeFileSync(NOTE_FILE, JSON.stringify({ a: n[0], b: n[1], c: n[2], until: Date.now() + sec * 1000 }), 'utf8');
    if (noteProc) return;
    const f = path.join(os.tmpdir(), 'wb_paste_note.ps1'); fs.writeFileSync(f, '\ufeff' + NOTE_PS, 'utf8');
    const p = spawn('powershell.exe', ['-NoProfile', '-STA', '-ExecutionPolicy', 'Bypass', '-File', f, NOTE_FILE], { windowsHide: true, stdio: 'ignore' });
    noteProc = p; const end = () => { if (noteProc === p) { noteProc = null; try { fs.unlinkSync(NOTE_FILE); } catch (e) {} } }; p.on('close', end); p.on('error', end);
  } catch (e) {}
}
// 사람이 키보드 · 마우스를 쓰는 중이면 손을 뗄 때까지 기다린다 → true(시작해도 됨) | false(ms 넘게 계속 쓰거나 작업이 멈춤). alive: 그 작업이 아직 살아 있는지
async function waitHands(ms, alive, quiet) {
  const t0 = Date.now(); if (!quiet) notice('wait', ms / 1000 + 10);
  for (;;) {
    let idle = true;
    if (C.isMac) { const r = await run('ioreg', ['-c', 'IOHIDSystem', '-r', '-d', '1'], 5000), m = /"HIDIdleTime"\s*=\s*(\d+)/.exec(String(r.out || '')); idle = !m || +m[1] / 1e6 >= 1500; if (!idle) await new Promise((r2) => setTimeout(r2, 300)); }
    else idle = (await ps('idle', 'x')) !== '사용 중';   // 확인을 못 하면(다른 오류) 기다리지 않고 그대로 한다
    if (alive && !alive()) return false;
    if (idle) return true;
    if (Date.now() - t0 > ms) return false;
    notice('wait', ms / 1000 + 10);   // quiet(옮기는 중간)에는 정말 쓰고 있을 때만 글을 바꾼다
  }
}

function run(cmd, args, ms) {
  return new Promise((res) => {
    let out = '', done = false;
    const p = spawn(cmd, args, { windowsHide: true });
    const t = setTimeout(() => { if (!done) { done = true; try { p.kill(); } catch (e) {} res({ code: -1, out: out + '\nERR 시간 넘김' }); } }, ms);
    p.stdout.on('data', (d) => { out += d.toString('utf8'); });
    p.stderr.on('data', (d) => { out += d.toString('utf8'); });
    p.on('close', (code) => { if (done) return; done = true; clearTimeout(t); res({ code, out }); });
    p.on('error', (e) => { if (done) return; done = true; clearTimeout(t); res({ code: -1, out: 'ERR ' + e.message }); });
  });
}

const okKey = (k) => /^[0-9a-zA-Z]{22,128}$/.test(String(k || ''));
let psFile = '';
async function ps(what, key) {
  if (!psFile) { psFile = path.join(os.tmpdir(), 'wb_paste_keys.ps1'); fs.writeFileSync(psFile, '﻿' + PS, 'utf8'); }
  const r = await run('powershell.exe', ['-NoProfile', '-STA', '-ExecutionPolicy', 'Bypass', '-File', psFile, '-Do', what, '-Key', key], 30000);
  const lines = String(r.out || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (r.code === 0 && lines.some((s) => /^OK /.test(s))) return '';
  const err = lines.find((s) => /^ERR /.test(s));
  return err ? err.slice(4) : ('코드 ' + r.code + (lines.length ? ' · ' + lines.slice(-1)[0].slice(0, 120) : ''));
}

// 맥 도우미(2026-12-23, JXA): 예전에는 키만 보내 ① 맨 앞 창 확인 ② 캔버스 클릭(포커스) ③ 복사됐는지 확인이 없어, 키가 플러그인 창 등으로 가도 「붙여넣음」으로 여겼다.
//  front = Figma 창이 맨 앞인지, click x y = 그 창의 비율 자리를 클릭하고 커서를 되돌림, count · copied n = 클립보드 번호가 바뀌고 Figma가 넣는 html이 있는지
//  클립보드 내용은 읽지 않는다(새 맥은 내용을 읽으면 허용 창이 뜬다 - 번호 · 형식은 뜨지 않음)
const JXA = String.raw`
ObjC.import('AppKit'); ObjC.import('CoreGraphics');
function wins() {
  var l = ObjC.deepUnwrap(ObjC.castRefToObject($.CGWindowListCopyWindowInfo(17, 0))) || [];
  return l.filter(function (w) { var b = w.kCGWindowBounds || {}; return +w.kCGWindowLayer === 0 && +b.Width >= 200 && +b.Height >= 200; });
}
function isFig(w) { return /^Figma/.test(String(w.kCGWindowOwnerName || '')); }
function run(a) {
  try {
    var what = a[0];
    if (what === 'front' || what === 'click') {
      var l = wins();
      if (!l.some(isFig)) return 'ERR Figma 데스크톱 창이 없음';
      if (!isFig(l[0])) return 'ERR Figma 창이 맨 앞이 아님(맨 앞: ' + l[0].kCGWindowOwnerName + ')';
      if (what === 'front') return 'OK front';
      var b = l[0].kCGWindowBounds, p = { x: Math.round(+b.X + b.Width * a[1]), y: Math.round(+b.Y + b.Height * a[2]) };
      try {
        var old = $.CGEventGetLocation($.CGEventCreate(null));
        [5, 1, 2].forEach(function (t) { $.CGEventPost(0, $.CGEventCreateMouseEvent(null, t, p, 0)); delay(0.08); });
        delay(0.3); $.CGWarpMouseCursorPosition(old);
      } catch (e) { return 'ERR POS ' + p.x + ' ' + p.y; }
      return 'OK click';
    }
    var pb = $.NSPasteboard.generalPasteboard;
    if (what === 'count') return 'COUNT ' + pb.changeCount;
    if (what === 'copied') {
      for (var i = 0; i < 20; i++) { delay(0.3); if (+pb.changeCount !== +a[1]) break; }
      if (+pb.changeCount === +a[1]) return 'ERR 복사가 되지 않음(⌘C가 Figma 화면에 들어가지 않음)';
      delay(0.3); var ty = (ObjC.deepUnwrap(pb.types) || []).join(',');
      return /html/i.test(ty) ? 'OK copied' : 'ERR 복사한 것이 Figma 화면이 아님(형식: ' + ty.slice(0, 80) + ')';
    }
    return 'ERR 알 수 없는 동작';
  } catch (e) { return 'ERR ' + String(e && e.message || e).slice(0, 120); }
}
`;
let jxaFile = '';
async function macOut(...a) {
  if (!jxaFile) { jxaFile = path.join(os.tmpdir(), 'wb_paste_keys.js'); fs.writeFileSync(jxaFile, JXA, 'utf8'); }
  const r = await run('osascript', ['-l', 'JavaScript', jxaFile, ...a.map(String)], 20000);
  return String(r.out || '').trim() || 'ERR 코드 ' + r.code;
}
async function mac(...a) { const o = await macOut(...a); return /^OK /m.test(o) ? '' : o.split('\n').pop().replace(/^ERR /, '').slice(0, 160); }
const macUi = (() => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const front = async (k) => {
    await run('open', ['figma://file/' + k], 15000); await wait(2500);
    for (let i = 0; i < 6; i++) { const e = await mac('front'); if (!e) return ''; if (i === 5) return e; await run('open', ['-a', 'Figma'], 10000); await wait(500); }
  };
  // 글쇠는 번호로(8 = C, 9 = V) 누른다: 한글 입력 상태에서도 같은 글쇠
  const key = async (n, mod = ' using command down') => { const r = await run('osascript', ['-e', `tell application "System Events" to key code ${n}${mod}`], 15000); return r.code === 0 ? '' : macWhy(r.out); };
  const click = async (pt) => {
    const e = await mac('click', pt[0], pt[1]); if (!e) return '';
    const m = /^POS (\d+) (\d+)/.exec(e); if (!m) return e;   // 마우스 이벤트를 못 만들면 System Events로 클릭
    const r = await run('osascript', ['-e', `tell application "System Events" to click at {${m[1]}, ${m[2]}}`], 15000); return r.code === 0 ? '' : macWhy(r.out);
  };
  return { wait, front, key, click };
})();
// 키 · 클릭이 막힌 이유: 권한이면 어디서 켜는지, 아니면 맥이 준 글 그대로
function macWhy(out) {
  const s = String(out || '').trim();
  if (/-1743|not authori[sz]ed|Apple ?Events?/i.test(s)) return '맥이 키 누르기를 막음 - 시스템 설정 › 개인정보 보호 및 보안 › 자동화에서 System Events를 허용';
  if (/1002|-25211|-1719|not allowed|assistive|허용/i.test(s)) return '맥이 키 누르기를 막음 - 시스템 설정 › 개인정보 보호 및 보안 › 손쉬운 사용에서 Figma AI Run(또는 터미널 · node)을 허용';
  return '키를 보내지 못함(' + s.split('\n').pop().slice(0, 120) + ')';
}

// job: transfer 작업(from.key · to.key). io: { mark(field) → 값, waitAck(field, 값, ms) → bool } — 플러그인과 주고받는 신호(writes.js가 작업 파일로)
// 돌려주는 값: {ok, msg}
async function pasteKeys(job, io) {
  const from = job && job.from && job.from.key, to = job && job.to && job.to.key;
  if (!okKey(from) || !okKey(to)) return { ok: false, msg: '파일 키가 잘못됨' };
  if (busy) return { ok: false, msg: '다른 붙여넣기가 진행 중' };
  busy = true;
  try {
    await new Promise((r) => setTimeout(r, 800));
    const t0 = Date.now(), alive = io && io.alive, hands = async (quiet) => { const ok = await waitHands(Math.max(5000, 90000 - (Date.now() - t0)), alive, quiet); if (ok) notice('move', 60); return ok; };   // 받는 쪽 플러그인이 3분까지 기다리므로 다 합쳐 90초
    const BUSY = { ok: false, msg: '키보드 · 마우스를 계속 쓰고 있어 시작하지 못함' };
    if (!(await hands())) return BUSY;
    if (C.isMac) {
      const { wait, front, key, click } = macUi;
      let e = '', pt = null;
      // 클릭한 자리에 플러그인 창 등이 있으면 복사가 안 되므로, 안 됐으면 다른 자리를 클릭해 한 번 더
      for (const p of [[0.5, 0.45], [0.35, 0.7]]) {
        if (alive && !alive()) return { ok: false, msg: '작업이 멈춤' };
        e = await front(from) || await click(p); if (e) return { ok: false, msg: e };
        if (io && !(await io.waitAck('selAt', io.mark('copyReq'), 20000))) return { ok: false, msg: '① 플러그인이 화면을 다시 고르지 못함(① 탭에서 플러그인이 켜져 있는지)' };
        await wait(500);
        e = await mac('front'); if (e) return { ok: false, msg: e };
        const c0 = await macOut('count'), n0 = (/^COUNT (\d+)/.exec(c0) || [])[1];
        e = await key(8); if (e) return { ok: false, msg: e };
        e = n0 == null ? c0.replace(/^ERR /, '') : await mac('copied', n0);
        if (!e) { pt = p; break; }
      }
      if (!pt) return { ok: false, msg: e };
      if (!(await hands(true))) return BUSY;
      e = await front(to) || await click(pt); if (e) return { ok: false, msg: e };
      if (io && !(await io.waitAck('prepAt', io.mark('pasteReq'), 20000))) return { ok: false, msg: '② 플러그인이 붙여넣기 준비를 못 함(② 탭에서 플러그인이 켜져 있는지)' };
      await wait(500);
      e = await mac('front') || await key(9); if (e) return { ok: false, msg: e };
      return { ok: true, msg: 'pasted' };
    }
    let e = await ps('tab', from); if (e) return { ok: false, msg: e };
    if (io && !(await io.waitAck('selAt', io.mark('copyReq'), 20000))) return { ok: false, msg: '① 플러그인이 화면을 다시 고르지 못함(① 탭에서 플러그인이 켜져 있는지)' };
    await new Promise((r) => setTimeout(r, 500));
    e = await ps('copy', from); if (e) return { ok: false, msg: e };
    if (!(await hands(true))) return BUSY;
    e = await ps('tab', to); if (e) return { ok: false, msg: e };
    if (io && !(await io.waitAck('prepAt', io.mark('pasteReq'), 20000))) return { ok: false, msg: '② 플러그인이 붙여넣기 준비를 못 함(② 탭에서 플러그인이 켜져 있는지)' };
    await new Promise((r) => setTimeout(r, 500));
    e = await ps('paste', to); if (e) return { ok: false, msg: e };
    return { ok: true, msg: 'pasted' };
  } catch (err) {
    return { ok: false, msg: String(err && err.message || err).slice(0, 160) };
  } finally { busy = false; }
}
/* 플러그인 없이 복사 · 붙여넣기(2026-12-23, xfer_claude.js): 화면마다 ① 탭 → Esc → 그 화면 링크(선택됨) → 복사 → 확인 → ② 탭 → Esc → 작업 페이지 링크 → 붙여넣기.
   링크로는 하나씩만 고를 수 있어 화면 수만큼 되풀이한다. step(붙인 화면) = 하나 끝날 때마다. 돌려주는 값 {ok, msg, pasted:[from]} - 중간에 막히면 그때까지 붙인 것 */
async function pasteNoPlug(job, alive, step) {
  const from = job && job.from && job.from.key, to = job && job.to && job.to.key, page = job && job.to && job.to.pageId, pasted = [], bad = (msg) => ({ ok: false, msg, pasted });
  const link = (k, n) => k + '?node-id=' + String(n).replace(':', '-'), okNode = (n) => /^\d+:\d+$/.test(String(n || ''));
  if (!okKey(from) || !okKey(to) || !okNode(page)) return bad('파일 키가 잘못됨');
  if (busy) return bad('다른 붙여넣기가 진행 중');
  busy = true;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)); let at = [0.5, 0.45];
  const macLink = async (k, n) => { let e = await macUi.front(k) || await macUi.click(at) || await macUi.key(53, ''); if (e) return e; await wait(250); e = await macUi.key(53, ''); if (e) return e; await wait(250); await run('open', ['figma://file/' + link(k, n)], 15000); await wait(2500); return mac('front'); };
  const go = async (k, n) => C.isMac ? macLink(k, n) : await ps('tab', k) || await ps('link', link(k, n));
  const copy = async () => {
    if (!C.isMac) return ps('copy', from);
    const c0 = await macOut('count'), n0 = (/^COUNT (\d+)/.exec(c0) || [])[1]; if (n0 == null) return c0.replace(/^ERR /, '');
    return await macUi.key(8) || mac('copied', n0);
  };
  try {
    for (const f of job.frames) {
      if (!okNode(f.from)) return bad('화면 번호가 잘못됨');
      if (!(await waitHands(90000, alive, pasted.length > 0))) return bad(alive() ? '키보드 · 마우스를 계속 쓰고 있어 시작하지 못함' : '작업이 멈춤');
      notice('move', 90);
      let e = await go(from, f.from) || await copy();
      if (e && alive()) { at = [0.35, 0.7]; await wait(2500); e = await go(from, f.from) || await copy(); }   // 큰 페이지는 여는 데 오래 걸려 아직 골라지지 않았을 수 있다. 맥은 가운데를 플러그인 창이 가렸을 수 있어 다른 자리를 클릭한다
      if (e) return bad('「' + f.name + '」 ' + e);
      if (!alive()) return bad('작업이 멈춤');
      if (!(await waitHands(60000, alive, true))) return bad('키보드 · 마우스를 계속 쓰고 있어 붙여넣지 못함');
      notice('move', 90);
      e = await go(to, page) || (C.isMac ? await macUi.key(9) : await ps('paste', to)); if (e) return bad('「' + f.name + '」 ' + e);
      pasted.push(f.from); if (step) step(pasted);
      await wait(2000);
    }
    return { ok: true, msg: '', pasted };
  } catch (err) { return bad(String(err && err.message || err).slice(0, 160)); } finally { busy = false; }
}
// 붙여넣지 못했으면 안내를 바로 내린다(붙였으면 화면을 제자리에 놓을 때까지 두고 restoreWin이 내린다)
async function pasteKeysNote(job, io) { const r = await pasteKeys(job, io); if (!r.ok && r.msg !== '다른 붙여넣기가 진행 중') notice('done', 0.1); return r; }

// 옮기기 전 창 상태 → {fg, min, fig} (윈도우만, 맥은 null)
async function winState() {
  if (C.isMac) return null;
  try {
    if (!psFile) { psFile = path.join(os.tmpdir(), 'wb_paste_keys.ps1'); fs.writeFileSync(psFile, '\ufeff' + PS, 'utf8'); }
    const r = await run('powershell.exe', ['-NoProfile', '-STA', '-ExecutionPolicy', 'Bypass', '-File', psFile, '-Do', 'state', '-Key', 'x'], 20000);
    const m = /STATE (-?\d+) ([01]) ([01])/.exec(String(r.out || ''));
    return m ? { fg: m[1], min: m[2] === '1', fig: m[3] === '1' } : null;
  } catch (e) { return null; }
}
// 옮기기가 끝나면(완료 · 실패) 되돌리기: Figma가 최소화돼 있었으면 다시 최소화, 아니면 쓰던 창을 다시 앞으로(그때 Figma를 쓰고 있었으면 그대로)
async function restoreWin(s, after) {   // after 'place': 플러그인 없이 옮기기는 붙인 뒤 Claude가 자리를 잡을 때까지 「되돌리지 마세요」를 띄워 둔다
  const end = () => (after ? notice(after, 180) : notice('done', 3));
  if (C.isMac || !s) { end(); return; }
  // 붙은 화면 놓기가 빨라 「완료」가 키 누르기(pasteKeys)보다 먼저 올 수 있다 — 끝날 때까지 기다린다(20초까지)
  for (let i = 0; busy && i < 40; i++) await new Promise((r) => setTimeout(r, 500));
  await new Promise((r) => setTimeout(r, 500));
  try { await ps('restore', [String(s.fg || 0).replace(/[^\d-]/g, '') || '0', s.min ? '1' : '0', s.fig ? '1' : '0'].join(',')); } catch (e) {}
  end();
}
// 탭만 앞으로(키는 누르지 않음): 탭이 뒤에 있으면 그 파일의 플러그인이 거의 멈춰 작업을 늦게 가져간다(시험 2026-11-20).
//  복사 옮기기를 맡기면 ① 탭, ①이 골라 두면 ② 탭을 앞으로 가져와 플러그인을 깨운다. 붙여넣는 중(pasteKeys)에는 하지 않는다
//  alive: 기다리는 사이 단계가 넘어갔거나 멈췄으면 가져오지 않는다
async function showTab(key, alive) {
  if (!okKey(key) || busy) return;
  try {
    showing++; let ok = false; try { ok = await waitHands(120000, alive); } finally { showing--; }
    if (busy) return;
    if (!ok) { if (!showing) notice('done', 0.1); return; }
    notice('move', 25);   // 이어지는 단계가 없으면(플러그인이 꺼져 있음) 25초 뒤 저절로 닫힌다
    if (C.isMac) await run('osascript', ['-e', `open location "figma://file/${key}"`], 15000);
    else await ps('tab', key);
  } catch (e) {}
}

module.exports = { pasteKeys: pasteKeysNote, pasteNoPlug, notice, waitHands, showTab, winState, restoreWin };
