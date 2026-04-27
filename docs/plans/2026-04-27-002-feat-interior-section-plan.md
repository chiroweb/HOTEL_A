---
title: 04 INTERIOR 섹션 추가 (미디어 파사드 흡수)
type: feat
status: completed
date: 2026-04-27
---

# 04 INTERIOR 섹션 추가

## Overview

WYNDHAM Songjeong 홈페이지의 04번 섹션 — 머무는 동안의 호흡. 미디어 파사드를 도시 스케일(EXTERIOR)에서 인티미트 스케일(INTERIOR)로 끌어와 진입 사진으로 사용하고, 그 빛이 만드는 호텔 안의 분위기 + 어메니티 6항목을 한 챕터에 담는다.

## Problem Frame

5섹션 흐름의 04 단계. 03 EXTERIOR 가 도시 스케일의 외관과 바다를 다뤘으니, 04 는 그 외관 빛이 안으로 들어와 만드는 분위기 + 시설을 담아야 한다. 03 작업 중 미디어 파사드 디테일 사진이 외관 챕터에서 어색해 컷됐고, 그 자리는 04 의 진입 사진 자리로 자연스럽게 옮긴다 — 같은 피사체를 두 스케일로 두 챕터에 거는 매거진식 서사.

## Requirements Trace

- R1. 단일 ivory `#F4F0E6` 캔버스 — 섹션 자체 배경 0
- R2. 단일 액센트 brass `#7A6A4F` — 1px 디테일에만 (`mono-pill--warm`, `photo--warm`)
- R3. 챕터 라벨 슬래시 `( 04 / INTERIOR )`
- R4. 한글 디스플레이 챕터당 1회 (`.display-kr`)
- R5. 사진 비율 두 종 다름 — 4:5 contained + 3:2 contained
- R6. 03 EXTERIOR 의 풀블리드 16:10 와 cadence 차별 — 04 는 두 사진 모두 contained (풀블리드 X)
- R7. 미디어 파사드는 04의 *진입 사진*으로 흡수 — EXTERIOR(urban) ↔ INTERIOR(intimate) 두 스케일 대조 서사
- R8. 어메니티 모노 리스트 6항목 — 1px hairline 디바이더만, 솔리드 카드 0, 컬러 면적 0
- R9. 단일 Reveal 모션 (opacity 0→1 + translateY 40→0, 0.75s, --ease)
- R10. CHIRO 10 commandments: 솔리드 버튼 0, 라운드 0, 아이콘 라이브러리 0, 일러스트 0, 듀오톤 0

## Scope Boundaries

**In scope**
- `components/sections/Interior.tsx` 신규
- `app/page.tsx` 에 03 EXTERIOR 직후 04 INTERIOR 추가
- `app/globals.css` 에 `.interior__media`, `.interior__grid` 추가 — `.amenities__list` 는 **재활용**

**Out of scope (별도 플랜)**
- 05 ROOMS 섹션
- Footer Location 흡수 리팩
- Hero/Concept 의 dual-accent 잔재 (`mono-pill--cool` 등) 청소
- DESIGN_GUIDE.md v0.1 → v0.2 락
- `.amenities__list` 클래스 → `.interior__amenities` 리네임
- `/amenities` 라우트 페이지 (StubPage 그대로 유지)
- 실촬 사진 / 실제 어메니티 데이터

## Context & Research

### Relevant Code and Patterns
- `components/sections/Exterior.tsx` — 직전 출하. ChapterAnchor + Reveal stagger + 12-col 그리드 패턴 동일하게 사용
- `components/sections/Concept.tsx` — `concept__grid` 12-col 비대칭 그리드 베이스
- `components/Reveal.tsx` — IntersectionObserver, threshold 0.18
- `components/ChapterAnchor.tsx` — `( {number} / {label} )` 슬래시 포맷 이미 OK
- `app/globals.css`:
  - `.amenities__list` (line 379–398) — 2-col 그리드, 1px hairline 디바이더, 모노 넘버. **이미 정의됨, 재활용**
  - `.photo`, `.photo--warm`, `.photo__cap`, `.mono-pill`, `.mono-pill--warm` — 캡션 인프라
  - `.section`, `.container`, `.divider`, `.chapter-anchor`, `[data-reveal]` — 모든 인프라 토큰

### External References (정합 백킹)
- aman.com — 단일 캔버스, 짧고 인티미트한 챕터, 사진 60% 비중
- dddhotel.jp — 매거진 운율, 어메니티 텍스트 구조

### Institutional Learnings
- 직전 EXTERIOR 작업에서 두 번째 사진(미디어 파사드 디테일)이 외관 챕터의 톤을 깼다 — 같은 사진을 INTERIOR 진입 자리로 옮기면 "두 스케일 대조" 서사가 자연스럽게 살아남
- 03 의 풀블리드와 04 의 contained 가 페이지 전체 cadence 의 호흡 차이를 만든다

## Key Technical Decisions

- **미디어 파사드 = 04 의 진입 사진** — 03 는 도시 스케일 풀블리드, 04 는 인티미트 스케일 4:5. 같은 피사체 두 스케일 = 매거진식 zoom-in
- **사진 둘 다 contained** — 03 가 풀블리드라 04 는 모두 컨테이너 안. 페이지 운율 차별
- **`.amenities__list` 재활용** — 추가 CSS 0. 클래스명이 INTERIOR 컨텍스트와 약간 어긋나지만 비주얼 동일, 리네임은 별도 플랜
- **메타 라인 분산** — `2400㎡` 등 미디어 파사드 메타는 본문 모노 라인에 (사진 캡션은 시각/시간만)
- **어메니티 6항목 placeholder** — 실제 시설 데이터 입수 후 교체. INFINITY POOL · WINDOW BISTRO · PARALLEL BAR · SPA & SAUNA · FITNESS · CONCIERGE 임시
- **디스플레이 단일 사이즈** — `.display-kr` 그대로. 크레센도 변형 클래스는 별도 디자인 락 플랜
- **Reveal stagger 0 / 0.15 / 0.3** — 03 패턴 동일

## Open Questions

### Resolved During Planning
- 미디어 파사드 흡수 방식: **A. 진입 사진** — 사용자 확정
- 어메니티 항목 수: 6 — 락
- 사진 cadence: 4:5 contained + 3:2 contained — 락
- 디스플레이 사이즈: `.display-kr` 단일 — 락
- 클래스 재활용: `.amenities__list` 그대로 — 락

### Deferred to Implementation
- 어메니티 6항목 정확 명칭·층수 — 공식 시설 자료 확인 후 교체. 임시 placeholder 진행
- 디스플레이 카피 — default `불을 끄지 않는 시간.` / 1차 작성 후 사장님 검토
- 본문 모노 메타 정확 포맷 — default `( 2400㎡ · 19F BAR · 1F SPA )` / 1차 작성 후 검토
- 미디어 파사드 placeholder picsum 시드 — 톤 확인 후 결정 (saturate 92% 필터 적용)
- 라운지/골드 디테일 placeholder picsum 시드
- "fulso hotel" 톤 캘리브레이션 — URL 입수 시 별도 다녀와서 반영

## Implementation Units

- [ ] **Unit 1: 04 INTERIOR 섹션 생성**

**Goal:** 미디어 파사드 클로즈업으로 진입하는 INTERIOR 챕터 신규. 6항목 어메니티 리스트 흡수.

**Requirements:** R1, R2, R3, R4, R5, R6, R7, R8, R9, R10

**Dependencies:** None (03 EXTERIOR 와 별개로 동작)

**Files:**
- Create: `components/sections/Interior.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css` (interior 섹션 클래스 추가)

**Approach:**
- ChapterAnchor: `number="04"` `label="INTERIOR"` `description="머무는 동안의 호흡"`
- 4:5 contained 사진 (미디어 파사드 클로즈업 — 야간 푸른 LED, 대각선 패널 디테일)
  - 컨테이너 안. 비대칭 그리드 컬럼 안에 들어가거나 max-width 로 제한
  - 캡션: `( 04 — FAÇADE / 0:42 AM )` (`mono-pill mono-pill--warm photo__cap`)
  - 클래스: `interior__media photo photo--warm`
- 12-col 비대칭 본문 그리드 (`.interior__grid`):
  - 좌(cols 1–6): 한글 디스플레이 1회 (`.display-kr`, default `불을 끄지 않는 시간.`)
  - 우(cols 8–12): 본문 3~4줄 + 모노 메타 라인 (default `( 2400㎡ · 19F BAR · 1F SPA )`)
- 어메니티 모노 리스트 — 기존 `.amenities__list` 클래스 그대로 사용. 6항목:
  - `( 01 ) INFINITY POOL · 19F`
  - `( 02 ) WINDOW BISTRO · 19F`
  - `( 03 ) PARALLEL BAR · 1F`
  - `( 04 ) SPA & SAUNA · 1F`
  - `( 05 ) FITNESS · 18F`
  - `( 06 ) CONCIERGE · 1F`
- 3:2 contained 사진 (라운지/골드 인테리어 디테일)
  - 캡션: `( 05 — LOUNGE / 22:00 )`
  - 클래스: `interior__detail photo photo--warm`
- 모든 자식 Reveal 래핑, stagger 0 / 0.15 / 0.3
- 사진 placeholder: picsum.photos 시드 + globals.css `.photo img` 의 saturate 92% 필터 자동 적용

**Technical design:** *(directional, not implementation)*

```
[ ChapterAnchor — 04 / INTERIOR | 머무는 동안의 호흡 ]
                                    (hairline ─────)

[ 4:5 contained photo — 미디어 파사드 LED close-up ]
   max-width 약 520px, grid-column 1 / span 6 또는 정렬 좌측
                                    ↗ ( 04 — FAÇADE / 0:42 AM )

[ .interior__grid (12-col asymmetric) ]
  cols 1–6  : 한글 display "불을 끄지 않는 시간."
  cols 8–12 : 본문 + 모노 메타

[ .amenities__list (재활용, 2-col, hairline dividers) ]
  ( 01 ) INFINITY POOL · 19F
  ...
  ( 06 ) CONCIERGE · 1F

[ 3:2 contained photo — 라운지/골드 디테일 ]
   max-width 약 760px, grid-column 6 / span 7 또는 우측 정렬
                                    ↗ ( 05 — LOUNGE / 22:00 )

전 영역 단일 ivory · brass 1px 디테일만 · contained · Reveal stagger
```

**Patterns to follow:**
- `components/sections/Exterior.tsx` — ChapterAnchor + Reveal + 12-col body 시퀀스
- `components/sections/Concept.tsx` — `concept__grid` 비대칭 그리드 호출 구조
- `app/globals.css` 의 `.amenities__list` — 그대로 재활용
- 토큰만 사용. 신규 토큰 도입 X

**Test scenarios:**
- 챕터 라벨이 슬래시 포맷 `( 04 / INTERIOR )` 로 노출
- 첫 사진(파사드)이 풀블리드가 아닌 컨테이너 안 (max-width 또는 grid-column 제약)
- 한글 디스플레이는 섹션 안에서 1회만 등장
- 어메니티 6항목 모두 1px hairline 디바이더로만 구분 (배경 0, 라운드 0)
- 두 번째 사진(라운지)도 contained
- 두 사진 비율 다름 (4:5 + 3:2)
- 모든 사진 하단 모노 캡션 존재
- Reveal stagger 동작 (스크롤 시 순차 진입)
- 헤더 sticky 와 충돌 없음 — `id="interior"` 앵커 클릭 시 부드러운 스크롤
- 모바일 (≤720px) 에서 그리드 1컬럼 붕괴, 어메니티 1컬럼

**Verification:**
- `npm run dev` → `localhost:3000` → 03 EXTERIOR 와 04 INTERIOR 사이 스크롤 시 cadence 차이 시각적으로 보임 (03 풀블리드 → 04 contained)
- 미디어 파사드가 페이지 안에서 두 스케일로 등장 (03 도시 / 04 인티미트)
- 어메니티 리스트 면적 채움 0, 1px brass 또는 hairline 만
- 03 EXTERIOR 출하 시 통과한 모든 R1–R10 체크 04 에서도 통과
- 페이지 끝까지 단일 ivory 유지

## System-Wide Impact

- **Interaction graph:** 04 는 순수 프레젠테이션 컴포넌트. 라우트/스토어/데이터 페치 영향 0
- **State lifecycle risks:** Reveal IntersectionObserver 인스턴스 추가 (현재 03 EXTERIOR 3개 + Hero 2개 + Concept 5개 + 04 신규 4개 ≈ 14개). 모바일 GPU 부담 무시 가능
- **API surface parity:** `/amenities` 라우트는 StubPage 그대로 유지. 본 플랜은 라우트 페이지 손대지 않음
- **CSS surface:** `.amenities__list` 가 INTERIOR 안에서 재활용되며 명목적으로는 두 곳 (homepage 04 + `/amenities` 라우트가 향후 본문에서 같은 클래스 사용 가능)에서 살아남. 리네임은 별도 정리 플랜

## Risks & Dependencies

- **R-A. Hero/Concept 의 dual-accent 잔재** — 03 출하 후에도 그대로. 04 만 brass 단일이라 페이지 톤 일관성은 본 플랜에서도 미완성. 인지하고 통과 — 별도 정리 플랜
- **R-B. 어메니티 6항목 임시값** — 공식 시설 자료 입수 후 교체. 정확 명칭·층수가 잘못된 채 출하될 위험. placeholder 임을 코드 주석에 명시 권장
- **R-C. 미디어 파사드 picsum placeholder** — 시드별 톤 들쭉날쭉. 03 의 dusk 사진과 톤 충돌하면 시각적 부조화. saturate 92% 필터로 1차 가림, 실촬 입수 시 별도 교체
- **R-D. `.amenities__list` 클래스 명명 부조화** — 클래스명이 컴포넌트 컨텍스트와 어긋남. 향후 `.interior__amenities` 리네임 시 호출부 일괄 수정 필요. 본 플랜에선 인지만
- **R-E. 4:5 사진 max-width 결정** — 03 EXTERIOR detail 사진은 520px 였으나 컷. 04 의 4:5 가 그리드 안에서 어디까지 차지할지는 구현에서 시각 보고 결정 (e.g., grid-column 1/span 6, 또는 max-width 520–600px)

## Documentation / Operational Notes

- 04 출하 후 `docs/plans/2026-04-27-002-feat-interior-section-plan.md` 의 frontmatter `status: active` → `completed`
- `.amenities__list` 가 두 컨텍스트에서 살아 있게 됨. 차후 정리 플랜에서 처리

## Sources & References

- 디자인 레퍼런스: aman.com (인티미트 스케일, 컨테인 사진), dddhotel.jp (매거진 어메니티 구조)
- 내부 자산: `/Users/choejeong-won/Desktop/design_fold/` — CHIRO Design System v1.0
- 기존 가이드: `DESIGN_GUIDE.md` v0.1
- 직전 출하 코드: `components/sections/Exterior.tsx`, `app/globals.css` (line 308–326 EXTERIOR 영역, line 379–398 amenities__list)
- 직전 플랜: `docs/plans/2026-04-27-001-feat-exterior-section-plan.md` (status: completed)
- 기존 패턴: `components/sections/Concept.tsx`, `components/sections/Hero.tsx`, `components/Reveal.tsx`, `components/ChapterAnchor.tsx`
