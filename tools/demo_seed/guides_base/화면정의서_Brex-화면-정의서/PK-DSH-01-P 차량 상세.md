---
cid: PK-DSH-01-P
title: 차량 상세
path: 주차 현황 > 차량 상세
type: Popup
version: 1.0
date: 2026.11.28
author: 최고관리자
user_type: [Admin]
policies: [POL-FEE-001]
figma:
---
# PK-DSH-01-P 차량 상세

- 호출하는 화면: [PK-DSH-01] 주차 현황 → 이 화면 (차량 번호를 누름)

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

