---
title: 03 EXTERIOR 섹션 추가
type: feat
status: completed
date: 2026-04-27
---

# 03 EXTERIOR 섹션 추가

## Overview

WYNDHAM Songjeong 홈페이지의 03번 섹션 — 송정 자연·외관·미디어 파사드를 한 챕터로 묶는 신규 섹션 1개. 압축·임팩 우선. 본 플랜은 단일 섹션 추가만 다루며, 04/05 섹션과 디자인 시스템 v0.2 락은 별도 플랜.

## Problem Frame

전체 홈페이지 흐름은 5섹션(HERO → CONCEPT → EXTERIOR → INTERIOR → ROOMS) 으로 사용자 확정. 그중 03 EXTERIOR 한 섹션만 본 플랜에서 만든다. Hero/Concept 은 이미 동작 중, 04/05 는 본 섹션 검증 후 별도 플랜에서 진행.

## Requirements Trace

- R1. 단일 ivory `#F4F0E6` 캔버스 — 섹션 자체에 배경 클래스 0
- R2. 단일 액센트 brass `#7A6A4F` — 면적 채움 0, 1px 디테일에만 (DESIGN_GUIDE의 `--accent-warm` 토큰 사용)
- R3. 챕터 라벨 슬래시 `( 03 / EXTERIOR )` (ChapterAnchor 이미 슬래시 — 그대로 사용)
- R4. 한글 디스플레이 챕터당 1회 (display-2 사이즈 — 02 CONCEPT보다 한 단 작게, 크레센도→데크레센도 운율 시작점)
- R5. 사진 비율 풀블리드 + 4:5 — 동일 비율 연속 금지
- R6. 단일 Reveal 모션 (opacity 0→1 + translateY 40→0, 0.7s, --ease)
- R7. CHIRO 10 commandments 준수: 솔리드 버튼 0, 라운드 0, 아이콘 라이브러리 0, 일러스트 0, 듀오톤 사진 0

## Scope Boundaries

**In scope**
- `components/sections/Exterior.tsx` 신규 생성
- `app/page.tsx` 에 03 EXTERIOR 추가 (Concept 직후)

**Out of scope (별도 플랜)**
- 04 INTERIOR / 05 ROOMS 섹션
- Footer Location 흡수 리팩
- Hero/Concept 안의 dual-accent (`--cool` / `mono-pill--cool`) 잔재 청소
- DESIGN_GUIDE.md v0.1 → v0.2 락
- 라우트 페이지 (/exterior 등)
- 실촬 사진 교체

## Context & Research

### Relevant Code and Patterns
- `components/sections/Concept.tsx` — 12-col 비대칭 그리드(`concept__grid`) 클래스 패턴 재활용 또는 동급 신규 클래스
- `components/sections/Hero.tsx` — 풀블리드 사진/플레이스홀더, 모노필 캡션 패턴
- `components/Reveal.tsx` — 진입 모션 그대로 사용
- `components/ChapterAnchor.tsx` — 슬래시 포맷 이미 OK
- `app/globals.css` — `--accent-warm` (brass), `--space-*`, `--bg`, mono 캡션 클래스 등 모든 토큰 보유. 신규 토큰 도입 금지

### External References (정합 백킹)
- aman.com — 단일 캔버스, 사진 60% 비중, 짧은 섹션
- dddhotel.jp — 매거진 운율, 풀블리드와 본문 그리드 교차

## Key Technical Decisions

- **신규 토큰 도입 금지** — 기존 `--accent-warm` (brass) 만 사용. 새 변수 만들지 않음
- **Concept 그리드 재활용 vs 신규 클래스** — Concept.tsx의 `.concept__grid` 와 동일 구조가 필요하면 별도 `.exterior__grid` 클래스 신규. CSS 중복은 후속 플랜에서 합칠 여지
- **photo 모디파이어 선택** — 본 섹션 사진 캡션은 brass 액센트 사용 (`photo--warm` 또는 무클래스 hairline). dual-accent 잔재 청소는 별도 플랜이라 `photo--warm` 그대로 사용해도 OK
- **사진 placeholder 전략** — picsum.photos + saturate 92% 임시 필터. 실촬 입수 시 별도 교체

## Open Questions

### Resolved During Planning
- 섹션 흐름·액센트·CTA 부재·배경 통일 — 사용자 확정

### Deferred to Implementation
- 미디어 파사드 정확 사양 (`2400㎡` 가 맞는지) — 임시값 사용, 추후 검증
- 송정 야경 placeholder 시드 — 첫 빌드 후 톤 확인하며 결정
- 한글 디스플레이 카피 (예: "바다가 첫 줄을, 빛이 마침표를." 또는 다른 안) — 1차 작성 후 사용자 검토

## Implementation Units

- [ ] **Unit 1: 03 EXTERIOR 섹션 생성**

**Goal:** 송정 자연·외관·미디어 파사드를 한 챕터로 묶은 신규 섹션. Concept 직후, Footer 직전 위치.

**Requirements:** R1, R2, R3, R4, R5, R6, R7

**Dependencies:** None

**Files:**
- Create: `components/sections/Exterior.tsx`
- Modify: `app/page.tsx`

**Approach:**
- ChapterAnchor: `number="03"` `label="EXTERIOR"` `description="송정 — 도시와 바다가 만나는 외피"`
- 풀블리드 사진 1장 (송정 야경 또는 외관 풀샷, 16:10 또는 3:2). 컨테이너 밖으로 빠지는 풀블리드 처리
- 헤어라인 1px 디바이더
- 12-col 비대칭 본문 그리드:
  - 좌(cols 1–6): 한글 디스플레이 1회 (display-2 사이즈 — 02보다 한 단 작게)
  - 우(cols 8–12): 본문 3~4줄 + 모노 메타 라인 (`19F · 240 ROOMS · 2400㎡ MEDIA FACADE`)
- 4:5 사진 1장 (미디어 파사드 디테일) — 본문 그리드 아래 우측 흘림 또는 별도 행
- 모든 사진 하단에 `( ## / LABEL )` 모노 캡션
- 진입 모션: 모든 자식 요소 Reveal 래핑 (delay 0 / 0.15 / 0.3 stagger)
- 사진 placeholder: picsum.photos 시드 + 임시 saturate 92% 필터

**Patterns to follow:**
- `components/sections/Concept.tsx` 의 12-col 비대칭 그리드 호출 구조
- `components/sections/Hero.tsx` 의 모노필 캡션 (`mono-pill` / `mono-pill--warm`)
- `components/Reveal.tsx` 사용 — `<Reveal delay={...}>` 래핑

**Test scenarios:**
- 챕터 라벨이 슬래시 포맷 `( 03 / EXTERIOR )` 로 노출
- 한글 디스플레이는 페이지 안에서 단 한 번만 등장 (CONCEPT 의 display-1 보다 한 단 작은 display-2)
- 사진 두 장의 종횡비가 다름 (풀블리드 + 4:5)
- 섹션 자체가 ivory 외 다른 배경색을 갖지 않음
- 모든 사진 하단에 모노 캡션 존재
- 페이지 진입 시 Reveal 모션 동작 (스크롤 시 opacity + translateY)
- 헤더 sticky 와 충돌 없음 (앵커 ID `#exterior` 클릭 시 부드럽게 스크롤)

**Verification:**
- `npm run dev` → `localhost:3000` → 02 CONCEPT 와 03 EXTERIOR 사이 스크롤 시 단일 ivory 톤 유지
- 모노 캡션이 면적 채움 0, brass 1px 디테일만 사용
- 03 섹션 안에서 솔리드 버튼·라운드·아이콘 라이브러리·드롭섀도우·그라디언트 잔재 0
- DESIGN_GUIDE v0.1 §13 Antipatterns 모두 통과

## Risks & Dependencies

- **R-A. Hero/Concept 의 dual-accent 잔재** — 03 EXTERIOR 가 brass 단일 액센트만 쓰지만, Hero/Concept 안에는 `--cool` 모디파이어가 그대로 남아 있어 페이지 전체 톤 일관성은 본 플랜으로 완성되지 않음. 정리는 별도 플랜에서. 본 플랜은 인지만 하고 통과
- **R-B. 사진 placeholder 톤 비균질** — picsum.photos 시드별 톤이 들쭉날쭉. 임시 saturate 필터로 가린 뒤 실촬 입수 시 교체. 톤이 너무 튀면 시드 변경
- **R-C. 미디어 파사드 수치 임시값** — `2400㎡` 가 정확하지 않을 수 있음. 추후 공식 자료로 교체

## Sources & References

- 디자인 레퍼런스: aman.com (단일 캔버스, 짧은 섹션, 괄호 라벨)
- 디자인 레퍼런스: dddhotel.jp (5–6섹션 매거진 운율, 단일 라이트 캔버스)
- 내부 자산: `/Users/choejeong-won/Desktop/design_fold/` — CHIRO Design System v1.0
- 기존 가이드: `DESIGN_GUIDE.md` v0.1
- 기존 코드: `components/sections/Hero.tsx`, `components/sections/Concept.tsx`, `components/Reveal.tsx`, `components/ChapterAnchor.tsx`
