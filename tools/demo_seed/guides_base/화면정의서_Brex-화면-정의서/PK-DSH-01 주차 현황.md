---
cid: PK-DSH-01
title: 주차 현황
path: 주차 현황
type: Page
version: 1.0
date: 2026.11.28
author: 최고관리자
user_type: [Admin]
policies: [POL-FEE-001]
figma:
---
# PK-DSH-01 주차 현황

- 호출하는 화면: [PK-LGN-01] 로그인 → 이 화면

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

