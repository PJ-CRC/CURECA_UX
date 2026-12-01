// 체험판 예시 데이터 만들기(2026-12-01) - 가상 제품 「ParkOps 주차 관리 콘솔」
//   node tools/demo_seed/make.js   (release.ps1 -Demo가 압축 전에 부른다)
//   → tools/demo_seed/files/ 아래에 설치 폴더 기준 경로로 쓴다(.history/… · prototypes/…). release.ps1 -Demo가 그대로 넣는다
//   UX 문서 원본 = guides_base/(체험판 서버에서 「기본 템플릿으로 시작」으로 만든 5개) + 아래에서 ParkOps 내용을 채움
//   날짜는 만드는 날 기준 며칠 전으로 잡는다(사용량 통계 기본 보기 「이번 주」 · 변경 이력에 최근 것으로 보이게)
//   회사 · 실제 제품 데이터는 쓰지 않는다
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'files');
const SRC = process.argv[2] || path.join(__dirname, 'guides_base');
if (!fs.existsSync(SRC)) { console.error('UX 문서 원본이 없습니다: ' + SRC); process.exit(1); }
fs.rmSync(OUT, { recursive: true, force: true });
// 날짜: ago(며칠 전, 'HH:MM') → 「YYYY-MM-DDTHH:MM:00+09:00」(한국 시각), md(며칠 전) → 「M/D」, ymd(며칠 전, '.') → 「YYYY.MM.DD」
const KST = (n) => { const d = new Date(Date.now() + 9 * 3600e3); d.setUTCDate(d.getUTCDate() - n); return d; };
const p2 = (x) => String(x).padStart(2, '0');
const ymd = (n, s) => { const d = KST(n); return [d.getUTCFullYear(), p2(d.getUTCMonth() + 1), p2(d.getUTCDate())].join(s || '-'); };
const ago = (n, hm) => { const t = `${ymd(n)}T${hm}:00+09:00`; if (new Date(t) <= new Date()) return t; const d = new Date(Date.now() + 9 * 3600e3 - 20 * 60e3); return `${ymd(0)}T${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:00+09:00`; };
// 프로토타입 맞춘 시각 = 만든 때(예시 요청보다 뒤라 「Figma에서 바뀐 화면」으로 뜨지 않게)
const NOW_ISO = (() => { const d = new Date(Date.now() + 9 * 3600e3); return d.toISOString().slice(0, 19) + '+09:00'; })();
const md = (n) => { const d = KST(n); return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`; };
// 이번 주(월 ~ 일) 안에 들어가게: 오늘이 월요일이면 0일 전만 이번 주라 최대한 오늘 쪽으로 모은다
const dow = (KST(0).getUTCDay() + 6) % 7;   // 월 0 … 일 6
const DAY = (k) => Math.max(0, Math.min(dow, 4) - k);   // k = 0(가장 옛것) … 4(가장 최근) → 며칠 전
const W = (rel, s) => { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, typeof s === 'string' ? s : JSON.stringify(s, null, 2) + '\n'); };
const BOM = '﻿';
const KEY = 'DEMOparkOps00000000000', FNAME = 'ParkOps 체험', PAGE = '주차 현황(작업중)', PC = 'DEMO-PC', PCID = 'demo-pc', BY = '최고관리자';
const BASIS = (d) => `작업 기준: basis ${d} · 작업규칙 ParkOps 작업규칙 @원본 · 정책서 ParkOps 정책서 · UX가이드 ParkOps UX 가이드 (UX가이드_ParkOps-UX-가이드) · 기준데이터 ParkOps 기준데이터 · 화면 정의서 ParkOps 화면 정의서`;

// ── 1. UX 문서: 기본 템플릿 사본 + ParkOps 내용 일부 ──
for (const d of fs.readdirSync(SRC)) {
  const sd = path.join(SRC, d); if (!fs.statSync(sd).isDirectory()) continue;
  for (const f of fs.readdirSync(sd)) W(`.history/guides/${d}/${f}`, fs.readFileSync(path.join(sd, f), 'utf8'));
}
const G = (id) => `.history/guides/${id}`;
const addFiles = (id, names) => { const p = path.join(OUT, G(id), 'meta.json'), m = JSON.parse(fs.readFileSync(p, 'utf8')); for (const n of names) if (!m.files.includes(n)) m.files.push(n); m.scope = '체험판 예시'; fs.writeFileSync(p, JSON.stringify(m, null, 2) + '\n'); };
const ovPath = path.join(OUT, G('UX가이드_ParkOps-UX-가이드'), '1. 개요.md');
fs.writeFileSync(ovPath, fs.readFileSync(ovPath, 'utf8')
  .replace('| 제품 | `※ 정할 것` |', '| 제품 | ParkOps 주차 관리 콘솔 (체험판 예시 - 가상 제품) |')
  .replace('| 플랫폼 | `※ 정할 것` PC / 태블릿 / 모바일 |', '| 플랫폼 | PC 웹 (관리자 콘솔) |')
  .replace('| 기준 해상도 | `※ 정할 것` (예: 1920 × 1080) |', '| 기준 해상도 | 1440 × 900 |')
  .replace('| 글꼴 | `※ 정할 것` (예: Pretendard) |', '| 글꼴 | Pretendard |'));
W(`${G('기준데이터_ParkOps-기준데이터')}/terms.csv`, BOM + [
  '분류,표준어,영문·화면 라벨,정의,값,쓰지 않는 표현,구분해야 하는 말,근거,상태,쓰는 곳',
  `주차,주차면,Parking Space,차 한 대를 세우는 칸,,주차칸 · 자리,주차장,기획 회의 ${md(DAY(0))},확정,PK-DSH-01`,
  `주차,주차장,Parking Lot,주차면이 모인 시설 하나,,주차 구역,주차면,기획 회의 ${md(DAY(0))},확정,PK-DSH-01`,
  '주차,이용률,Occupancy,주차 중인 주차면 ÷ 전체 주차면,0 ~ 100%,점유율,,POL-PRK-001,확정,PK-DSH-01',
  '정산,정산 대기,Pending Payment,출차했지만 요금을 내지 않은 건,,미정산 · 미납,,POL-FEE-001,확정,PK-DSH-01',
  `정산,무료 시간,Free Time,요금을 받지 않는 처음 시간,30분,무료 주차,,요금 회의 ${md(DAY(3))},확정,PK-DSH-01-P`,
  '차량,차량 번호,Plate Number,번호판 글자,예: 12가 3456,차번 · 번호판,,,확정,PK-DSH-01-P'].join('\n') + '\n');
W(`${G('기준데이터_ParkOps-기준데이터')}/status-values.csv`, BOM + [
  '분류,레벨,대상,코드명,UI 표기 (영문),UI 표기 (한글),설명,근거',
  '주차면,1,주차면,EMPTY,Empty,빈 자리,차가 없음,POL-PRK-001',
  '주차면,1,주차면,PARKED,Parked,주차 중,차가 있고 정산 전,POL-PRK-001',
  '주차면,1,주차면,RESERVED,Reserved,예약,예약 시각 30분 전부터,POL-PRK-001',
  '주차면,1,주차면,BLOCKED,Blocked,사용 중지,점검 · 공사로 막음,POL-PRK-001'].join('\n') + '\n');
W(`${G('기준데이터_ParkOps-기준데이터')}/ia-screens.csv`, BOM + [
  '앱,Lv.1,Lv.2,Lv.3,Type,CID,짝 CID,비고',
  'ParkOps,로그인,,,Page,PK-LGN-01,,',
  'ParkOps,주차 현황,,,Page,PK-DSH-01,,',
  'ParkOps,주차 현황,차량 상세,,Popup,PK-DSH-01-P,,차량 번호를 누르면'].join('\n') + '\n');
W(`${G('기준데이터_ParkOps-기준데이터')}/alert-catalog.csv`, BOM + [
  'ID,종류,등급,사용 여부,발생 조건,제목 (Main title),부제 (Sub title),Primary 버튼,Secondary 버튼,버튼 동작,사용 화면 (CID),확인할 점',
  'Alert_001,Alert,Warning,사용,아이디 · 비밀번호가 틀렸을 때,Login failed.,Check your ID and password.,OK,,OK: 닫기,PK-LGN-01,',
  'Confirm_001,Confirm,Warning,사용,[출차 처리]를 눌렀을 때,Check out this vehicle?,The fee will be charged now.,Check Out,Cancel,Check Out: 정산 후 닫기 · Cancel: 닫기,PK-DSH-01-P,'].join('\n') + '\n');
W(`${G('정책서_ParkOps-정책서')}/6. 요금 · 정산.md`, `---
id: POL-FEE-001
title: 주차 요금 · 무료 시간
summary: 처음 30분은 무료, 이후 10분마다 요금
domain: 정산
menus: [주차 현황]
cids: [PK-DSH-01, PK-DSH-01-P]
status: 확정
version: 1.1
date: ${ymd(DAY(3), '.')}
sources: [요금 정책 회의 ${ymd(DAY(3))}]
alerts: [Confirm_001]
---
# POL-FEE-001 주차 요금 · 무료 시간

## 정의

입차 시각부터 출차 시각까지의 시간으로 요금을 매긴다.

## 규칙

1. 입차 시각부터 **30분까지는 무료**임. (v1.1, 요금 정책 회의 ${md(DAY(3))} - 예전 15분)
2. 30분을 넘으면 10분마다 1,000원을 더함.
3. 출차했지만 요금을 내지 않은 건은 「정산 대기」로 보임.

## 예외

- 사용 중지(Blocked) 주차면에 세운 차는 요금을 받지 않음.

## 변경 이력

| 버전 | 날짜 | 내용 | 근거 (논의 대상 ID · 회의) |
| --- | --- | --- | --- |
| 1.0 | ${ymd(DAY(0) + 7, '.')} | 처음 씀 (무료 15분) | 기획 회의 ${md(DAY(0) + 7)} |
| 1.1 | ${ymd(DAY(3), '.')} | 무료 시간 15분 → 30분 | 요금 정책 회의 ${md(DAY(3))} |
`);
addFiles('정책서_ParkOps-정책서', ['6. 요금 · 정산.md']);
const scr = (cid, title, p, type, body) => `---
cid: ${cid}
title: ${title}
path: ${p}
type: ${type}
version: 1.0
date: ${ymd(DAY(4), '.')}
author: ${BY}
user_type: [Admin]
policies: [POL-FEE-001]
figma:
---
# ${cid} ${title}

${body}
`;
W(`${G('화면정의서_ParkOps-화면-정의서')}/PK-LGN-01 로그인.md`, scr('PK-LGN-01', '로그인', '로그인', 'Page', `## 디스크립션

0  로그인 화면
 ● 정의
  - 관리자가 아이디 · 비밀번호로 들어오는 화면

1  아이디 · 비밀번호
 ● 규칙
  - 둘 다 넣어야 [Log in]이 켜짐

2  [Log in]
 ● 규칙
  - 틀리면 Alert_001
  - 맞으면 [PK-DSH-01] 주차 현황으로 이동
`));
W(`${G('화면정의서_ParkOps-화면-정의서')}/PK-DSH-01 주차 현황.md`, scr('PK-DSH-01', '주차 현황', '주차 현황', 'Page', `- 호출하는 화면: [PK-LGN-01] 로그인 → 이 화면

## 디스크립션

0  주차 현황
 ● 정의
  - 주차장 하나의 지금 상태를 한눈에 보는 화면

1  요약 카드 (이용률 → 빈 자리 → 정산 대기 순서)
 ● 규칙
  - 이용률 = 주차 중 ÷ 전체 주차면 (POL-PRK-001)
  - 정산 대기 = 출차했지만 요금을 내지 않은 건 (POL-FEE-001)

2  주차 목록
 ● 규칙
  - 차량 번호를 누르면 [PK-DSH-01-P] 차량 상세
  - 상태 표기는 기준데이터 status-values (빈 자리 · 주차 중 · 예약 · 사용 중지)
`));
W(`${G('화면정의서_ParkOps-화면-정의서')}/PK-DSH-01-P 차량 상세.md`, scr('PK-DSH-01-P', '차량 상세', '주차 현황 > 차량 상세', 'Popup', `- 호출하는 화면: [PK-DSH-01] 주차 현황 → 이 화면 (차량 번호를 누름)

## 디스크립션

0  차량 상세
 ● 정의
  - 차 한 대의 입차 시각 · 주차 시간 · 지금 요금

1  지금 요금
 ● 규칙
  - 처음 30분 무료, 이후 10분마다 1,000원 (POL-FEE-001 v1.1)

2  [출차 처리]
 ● 규칙
  - Confirm_001로 묻고, Check Out이면 정산 후 닫음
`));
addFiles('화면정의서_ParkOps-화면-정의서', ['PK-LGN-01 로그인.md', 'PK-DSH-01 주차 현황.md', 'PK-DSH-01-P 차량 상세.md']);

// ── 2. 변경 이력(요청) · 사용량 ──
const base = { kind: 'request', team: 'cureca', doneBy: 'Claude', pc: PC, fileKey: KEY, fileName: FNAME, page: PAGE, pageId: '1:2', type: '요청', layout: '', shot: '', shots: [], images: [], marks: [], ask: null, replies: [], raws: [] };
const reqs = [
  { n: 1, at: ago(DAY(0), '10:12'), from: ago(DAY(0), '10:05'), status: '완료', frame: 'PK-LGN-01', nodeId: '10:100',
    text: '로그인 화면 [Sign in] 버튼 문구를 [Log in]으로 통일해줘',
    note: `로그인 화면 버튼 문구를 「Log in」으로 통일했습니다.\n\n**[고친 것]**\n- 화면: PK-LGN-01 [Sign in] → [Log in]\n- 화면 정의서 PK-LGN-01 #2 문구도 같이 고침\n\n${BASIS(`${ymd(DAY(0))} 10:05`)}`,
    use: [9, 182000, 21000, 3600, 0.31] },
  { n: 2, at: ago(DAY(1), '14:40'), from: ago(DAY(1), '14:22'), status: '완료', frame: 'PK-DSH-01', nodeId: '20:200',
    text: '주차 현황 요약 카드 순서를 이용률 → 빈 자리 → 정산 대기로 바꿔줘',
    note: `요약 카드 순서를 「이용률 → 빈 자리 → 정산 대기」로 바꿨습니다.\n\n**[고친 것]**\n- 화면: PK-DSH-01 카드 3개 순서 바꿈, 간격은 그대로(24px)\n- 화면 정의서 PK-DSH-01 #1 제목에 순서를 적음\n\n**[확인 필요]**\n- C1 카드 아래 「지난주보다」 문구는 정의서에 없어 그대로 둠\n\n${BASIS(`${ymd(DAY(1))} 14:22`)}`,
    use: [21, 512000, 48000, 9100, 0.88] },
  { n: 3, at: ago(DAY(2), '16:05'), from: ago(DAY(2), '15:48'), status: '보류', frame: 'PK-DSH-01', nodeId: '20:200',
    text: '주차 목록에 「예약」 상태도 보이게 해줘',
    note: `「예약」 상태를 목록에 넣기 전에 정할 것이 있어 「보류」로 두었습니다.\n\n[질문 대기]\n\n| # | 물을 것 | 고를 것 | 추천 | 답마다 하는 일 |\n| --- | --- | --- | --- | --- |\n| Q1 | 예약 표시를 언제부터 보일까요? (POL-PRK-001에 없음) | 예약 30분 전부터 / 예약 시각부터 | **예약 30분 전부터** | 30분 전부터: 기준데이터 설명대로 · 예약 시각부터: 기준데이터 설명도 고침 |\n| Q2 | 예약 칸 색 | 파랑 / 회색 | **파랑** | 파랑: 상태 색 표에 더함 · 회색: 사용 중지와 같은 색 |\n\n${BASIS(`${ymd(DAY(2))} 15:48`)}`,
    use: [14, 268000, 30000, 5200, 0.47] },
  { n: 4, at: ago(DAY(3), '17:30'), from: ago(DAY(3), '17:02'), status: '완료', frame: 'PK-DSH-01-P', nodeId: '30:300',
    text: '오늘 회의 결정대로 무료 시간 30분 반영해줘',
    replies: [{ at: ago(DAY(3), '17:12'), by: BY, q: 'Q1을 골라 주세요 (무료 시간 기준)', text: 'Q1: 입차 시각 기준' }],
    note: `요금 정책 회의(${md(DAY(3))}) 결정대로 무료 시간을 15분에서 30분으로 바꿨습니다.\n\n**[고친 것]**\n- 정책서 POL-FEE-001 v1.1: 규칙 1 「30분까지 무료」, 변경 이력 줄 더함\n- 화면 정의서 PK-DSH-01-P #1 요금 규칙\n- 화면: PK-DSH-01-P 요금 안내 문구 「First 30 min free」\n\n**[답 반영]**\n- Q1 「입차 시각 기준」: 무료 시간은 입차 시각부터 셈\n\n${BASIS(`${ymd(DAY(3))} 17:02`)}`,
    use: [33, 905000, 61000, 14800, 1.52] },
  { n: 5, at: ago(DAY(4), '11:20'), from: ago(DAY(4), '10:41'), status: '완료', frame: 'PK-DSH-01-P', nodeId: '30:300',
    text: '주차 현황에서 차량 번호를 누르면 뜨는 차량 상세 팝업 만들어줘',
    note: `차량 상세 팝업(PK-DSH-01-P)을 새로 그렸습니다.\n\n**[고친 것]**\n- 화면: Popup 560 × 420, 입차 시각 · 주차 시간 · 지금 요금 · [출차 처리]\n- [출차 처리]는 Confirm_001로 묻게 함(기준데이터 알럿 카탈로그)\n- 화면 정의서 PK-DSH-01-P 새로 씀\n\n${BASIS(`${ymd(DAY(4))} 10:41`)}`,
    use: [47, 1320000, 88000, 21000, 2.21] }
];
for (const r of reqs) {
  const id = `${PCID}_R00${r.n}`, at = r.at;
  W(`.history/entries/${id}.json`, Object.assign({}, base, { id, status: r.status, at, createdAt: r.from, by: BY, reqId: `R00${r.n}`, frame: r.frame, nodeId: r.nodeId, text: r.text, note: r.note,
    frames: [{ nodeId: r.nodeId, name: r.frame }], replies: r.replies || [], raws: [{ at, text: r.note }] }));
  const [calls, cacheRead, cacheWrite, output, usd] = r.use;
  W(`.history/usage/${id}.json`, { id, kind: 'request', reqId: `R00${r.n}`, reqType: '요청', team: 'cureca', at, from: r.from, by: BY, doneBy: 'Claude', pc: PC, fileKey: KEY, fileName: FNAME, page: PAGE, frame: r.frame, nodeId: r.nodeId,
    text: r.text, models: { 'claude-opus-5-5': calls }, calls, input: calls * 3, cacheWrite, cacheRead, output, total: calls * 3 + cacheWrite + cacheRead + output, usd });
}
W(`.history/usage/${PCID}_J001.json`, { id: `${PCID}_J001`, kind: 'work', reqId: '', reqType: '', team: 'cureca', at: ago(DAY(4), '15:10'), from: ago(DAY(4), '14:30'), by: BY, doneBy: 'Claude', pc: PC,
  fileKey: KEY, fileName: FNAME, page: '', frame: '', nodeId: '', text: '프로토타입: ParkOps 주차 현황 (J001)', models: { 'claude-opus-5-5': 38 }, calls: 38, input: 114, cacheWrite: 70000, cacheRead: 1100000, output: 26000, total: 1196114, usd: 1.86 });

// ── 3. 회의록 ──
W('.history/minutes/m20261124-demo01.md', `---
id: m20261124-demo01
date: ${ymd(DAY(0))} 14:00
title: 주차 현황 화면 검토
attendees: 기획 2명 · 디자인 1명 · 개발 1명 (체험판 예시)
by: ${BY}
createdAt: ${ago(DAY(0), '15:00')}
updatedBy: ${BY}
updatedAt: ${ago(DAY(0), '15:00')}
summary: 요약 카드 순서와 로그인 문구를 정함
---
[주차 현황]
- 요약 카드는 이용률이 가장 먼저 보여야 함 → 이용률 · 빈 자리 · 정산 대기 순서
- 목록에서 차량 번호를 누르면 상세 팝업 (다음 주까지 설계)

[로그인]
- 버튼 문구 「Sign in」 · 「Log in」이 섞여 있음 → 「Log in」으로 통일
`);
W('.history/minutes/m20261127-demo02.md', `---
id: m20261127-demo02
date: ${ymd(DAY(3))} 16:00
title: 요금 정책 회의
attendees: 운영 1명 · 기획 2명 (체험판 예시)
by: ${BY}
createdAt: ${ago(DAY(3), '16:40')}
updatedBy: ${BY}
updatedAt: ${ago(DAY(3), '16:40')}
summary: 무료 시간 15분 → 30분
---
[요금]
- 무료 시간을 15분에서 30분으로 늘림 (입차 시각 기준)
- 30분 뒤로는 10분마다 1,000원 (그대로)

[정산 대기]
- 출차 뒤 요금을 내지 않은 건을 대시보드에 따로 보이기로 함
`);

// ── 4. 프로토타입(이 PC 것, 화면별 형식) ──
const PID = 'p20261128-j001', PD = `prototypes/${PID}`;
const frames = [{ nodeId: '10:100', name: 'PK-LGN-01', page: PAGE }, { nodeId: '20:200', name: 'PK-DSH-01', page: PAGE }, { nodeId: '30:300', name: 'PK-DSH-01-P', page: PAGE }];
W(`${PD}/meta.json`, { id: PID, name: 'ParkOps 주차 현황', fileKey: KEY, fileName: FNAME, env: '', start: '10:100', frames,
  text: '로그인 → 주차 현황 → 차량 번호를 누르면 차량 상세 팝업, [출차 처리]는 확인 창을 띄우고 목록에서 빈 자리로 바꿔줘 (체험판 예시)',
  entry: 'index.html', format: 'screens', width: 1440, height: 900, by: BY, jobId: 'J001', createdAt: ago(DAY(4), '14:30'), updatedAt: NOW_ISO, syncedAt: NOW_ISO });
W(`${PD}/index.html`, fs.readFileSync(path.join(__dirname, 'proto_index.html'), 'utf8'));
console.log('ok:', OUT);
