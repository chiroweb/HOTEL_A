---
title: 05 AMENITY 갤러리 + 06 FAQ 마무리 (ROOMS 패스)
type: feat
status: completed
date: 2026-04-27
---

# 05 AMENITY 갤러리 + 06 FAQ 마무리

## Overview

ROOMS 섹션을 의도적으로 패스하고, 두 개의 닫는 섹션을 추가한다 — **05 AMENITY** (사진 갤러리, 페이지 운율의 쉼표) + **06 FAQ** (정보 정리식 마무리). CTA 섹션은 여전히 부재. AMENITY 는 **단정한 1열 5개 균일 4:5 사진** — 지금까지 모두 비대칭이었던 페이지에서 의도적으로 균일한 운율을 한 챕터에 두어 시각적 "쉼표" 를 만든다.

## Problem Frame

5섹션(HERO/CONCEPT/EXTERIOR/INTERIOR/ROOMS) 흐름의 마지막 단계에서 ROOMS 가 페이지 결과 안 맞는다는 판단. 이유: 호텔의 룸 디테일은 `/rooms` 라우트 페이지에서 다루는 것이 자연스럽고, 홈페이지는 분위기·서사 중심으로 닫는 것이 Aman 결. 따라서 ROOMS 자리에 두 개의 마무리 섹션을 둔다 — 한 챕터는 시각적 쉼표(AMENITY 갤러리), 한 챕터는 안내 정리(FAQ). 페이지 전체 흐름이 "분위기 → 외피 → 내부 → 쉼 → 안내" 로 닫힘.

## Requirements Trace

- R1. 단일 ivory `#F4F0E6` 캔버스 — 두 섹션 모두 배경 0
- R2. 단일 액센트 brass `#7A6A4F` — 1px 디테일에만
- R3. 챕터 라벨 슬래시 `( 05 / AMENITIES )`, `( 06 / FAQ )`
- R4. 별도 CTA 섹션 없음 (Header sticky + Footer만)
- R5. AMENITY 갤러리 = **균일 1열 5개 4:5 사진** — 의도적으로 비대칭을 깬 운율 (시각적 쉼표)
- R6. AMENITY 사진 캡션 = 모노필 `( ## · LABEL )` 형태
- R7. FAQ = 5개 정적 펼친 Q+A — accordion 없음, JS 인터랙션 0
- R8. FAQ 좌측 모노 넘버 `( 01 )` + 우측 Q+A, hairline 디바이더
- R9. 단일 Reveal 모션 (지금까지 패턴 동일)
- R10. CHIRO 10 commandments — 솔리드 카드 0, 라운드 0, 아이콘 라이브러리 0, 일러스트 0, 듀오톤 0
- R11. INTERIOR 의 6항목 모노 텍스트 리스트는 **그대로 유지** (textual POV) — 새 AMENITY 갤러리는 visual POV. 두 섹션이 같은 어메니티를 다른 위계로 노출

## Scope Boundaries

**In scope**
- `components/sections/Amenity.tsx` 신규
- `components/sections/Faq.tsx` 신규
- `app/page.tsx` 에 두 섹션 추가 (INTERIOR 직후 → AMENITY → FAQ → Footer)
- `app/globals.css` 에 amenity-gallery / faq 클래스 추가

**Out of scope (별도 플랜)**
- ROOMS 섹션 (의도적 컷, 별도 플랜으로 부활 여부 결정 가능)
- Footer Location 흡수 리팩
- Hero/Concept dual-accent 잔재 청소
- DESIGN_GUIDE.md v0.2 락
- `/amenities`, `/faq` 라우트 페이지 (StubPage 그대로)
- 실 콘텐츠 (어메니티 사진, FAQ 정확 답변)

## Context & Research

### Relevant Code and Patterns
- `components/sections/Interior.tsx` — `.amenities__list` 텍스트 리스트 (그대로 유지)
- `components/sections/Exterior.tsx` — 단순 1열 사진 (참고)
- `components/Reveal.tsx` — 진입 모션
- `components/ChapterAnchor.tsx` — `( ## / LABEL )` 슬래시 포맷
- `app/globals.css`:
  - `.photo`, `.photo--warm`, `.photo__cap`, `.mono-pill--warm` — 캡션 인프라
  - `.section`, `.container`, `.divider`, `.chapter-anchor` — 섹션 셸
  - `[data-reveal]` — 모션
  - `.section` 패딩 = 120px (이전 플랜에서 락)

### External References (정합 백킹)
- aman.com — "vertical rectangles 363×478px" 균일 카드 갤러리
- aman.com — 정적 정보 섹션 (FAQ-like) 흔히 단순 펼친 리스트
- dddhotel.jp — 매거진 운율, 단일 라이트 캔버스

### Institutional Learnings
- 페이지 전체가 비대칭(EXTERIOR 풀블리드, INTERIOR 페어, CONCEPT 비대칭 그리드)이라, AMENITY 한 챕터를 의도적으로 균일하게 두면 강한 "쉼표" 효과 — 운율 차별이 디자인 의도를 살린다

## Key Technical Decisions

- **AMENITY 사진 5개** (POOL · BAR · BISTRO · SPA · FITNESS) — INTERIOR 텍스트 리스트 6항목 중 비주얼 약한 CONCIERGE 제외. 시퀀스는 INTERIOR 텍스트 순서와 매핑
- **균일 4:5 + grid 5-col** — `.amenities-gallery` 클래스 신규. 모든 셀 동일 비율·동일 너비
- **Gap 24px** — 갤러리 답게 살짝 좁게 (32px 보다 타이트)
- **사진 캡션 = 모노필 `photo__cap`** — 다른 섹션과 동일 인프라 재활용
- **FAQ 정적 펼침** — `<details>` 사용 안 함. JS interaction 0. 가장 단순
- **FAQ 그리드** = 좌측 모노 넘버 컬럼 (~80px 고정) + 우측 Q+A 컬럼 (1fr)
- **Q 사이즈** = clamp(18px, 2vw, 24px), weight 500. 디스플레이 아님 — 본문 위계
- **A 사이즈** = body (16px), color: text-muted. 답변은 살짝 약하게 (안내 톤)
- **AMENITY 디스플레이 0** — 사진이 주역. 텍스트 최소
- **FAQ 디스플레이 0** — 안내성이라 디스플레이 불필요. 챕터 앵커만으로 충분

## Open Questions

### Resolved During Planning
- 레이아웃: 단정히 1열 5개 균일 4:5 — 사용자 확정
- 사진 수: 5 — 락
- FAQ 수: 5 — 락
- FAQ 인터랙션: 정적 펼침 (no accordion) — 락
- ROOMS 패스: 사용자 확정
- INTERIOR 텍스트 리스트 유지: 락

### Deferred to Implementation
- AMENITY 사진 placeholder picsum 시드 — 5개 톤 일관성 1차 확인 후 결정
- AMENITY 한글 부제 — default `잠시 머무는 자리`. 1차 후 검토
- FAQ 5개 질문·답변 정확 카피 — 호텔 공식 정보 확보 후 교체. 임시 placeholder:
  1. 체크인/체크아웃 시간
  2. 발렛/주차
  3. 어메니티 이용
  4. 변경/취소 정책
  5. 펫/어린이 동반
- FAQ 한글 부제 — default `자주 묻는 질문`

## Implementation Units

- [ ] **Unit 1: 05 AMENITY 갤러리 섹션 생성**

**Goal:** 균일 1열 5개 4:5 사진 갤러리 — 페이지 운율의 쉼표 역할.

**Requirements:** R1, R2, R3, R5, R6, R9, R10

**Dependencies:** None

**Files:**
- Create: `components/sections/Amenity.tsx`
- Modify: `app/page.tsx` (Interior 직후 추가)
- Modify: `app/globals.css` (amenity-gallery 클래스 + 모바일)

**Approach:**
- ChapterAnchor: `number="05"` `label="AMENITIES"` `description="잠시 머무는 자리"`
- 5개 사진 배열 const (label + picsum seed):
  - POOL · 19F
  - BAR · 1F
  - BISTRO · 19F
  - SPA · 1F
  - FITNESS · 18F
- `.amenities-gallery` = grid-template-columns: repeat(5, 1fr), gap: 24px
- 각 셀: aspect-ratio 4/5, .photo .photo--warm, 사진 + 모노필 캡션
- 진입 모션: Reveal stagger (5개 셀, delay 0 / 0.1 / 0.2 / 0.3 / 0.4 — 좌→우 시퀀스)
- 디스플레이 없음. ChapterAnchor 만으로 챕터 정체성

**Patterns to follow:**
- `components/sections/Exterior.tsx` 의 ChapterAnchor + Reveal 진입
- `app/globals.css` 의 `.photo`, `.photo--warm`, `.mono-pill--warm`, `.photo__cap` 그대로 사용
- 신규 토큰 도입 X

**Test scenarios:**
- 챕터 라벨 슬래시 `( 05 / AMENITIES )` 노출
- 사진 5장 모두 동일 너비·동일 4:5 비율
- 사진 사이 gap 24px (다른 섹션의 32px 보다 타이트)
- 모든 사진 하단에 모노필 캡션 `( ## · LABEL )`
- 단일 ivory 배경 — 섹션 자체 배경 0
- Reveal stagger 가 좌→우 시퀀스로 동작
- 모바일 (≤720px) 1-col 또는 2-col 으로 자연 붕괴

**Verification:**
- `npm run dev` → `localhost:3000` → 04 INTERIOR 와 05 AMENITY 사이 운율 변화 시각적으로 보임 (비대칭 → 균일)
- 사진 5장 brass 1px 캡션만 (면적 채움 0)
- 04 INTERIOR 의 텍스트 어메니티 리스트와 05 갤러리가 동일 어메니티를 다른 POV 로 노출

---

- [ ] **Unit 2: 06 FAQ 마무리 섹션 생성**

**Goal:** 정적 펼친 Q+A 5개 — 페이지를 안내성으로 닫음. CTA 섹션 부재의 마무리 역할.

**Requirements:** R1, R2, R3, R4, R7, R8, R9, R10

**Dependencies:** Unit 1 (페이지 순서상 직후)

**Files:**
- Create: `components/sections/Faq.tsx`
- Modify: `app/page.tsx` (Amenity 직후 추가)
- Modify: `app/globals.css` (faq 클래스 + 모바일)

**Approach:**
- ChapterAnchor: `number="06"` `label="FAQ"` `description="자주 묻는 질문"`
- 5개 Q+A 배열 const (placeholder, TODO 주석):
  - Q. 체크인은 몇 시부터인가요? / A. 15:00 부터 가능, 체크아웃은 11:00. 얼리·레이트는 객실 컨디션에 따라.
  - Q. 발렛 파킹이 가능한가요? / A. 24시간 발렛 서비스 제공. 컴플리멘터리 또는 시간당 요금 정보.
  - Q. 어메니티 이용 시간이 어떻게 되나요? / A. POOL/SPA 06:00–22:00, BAR 17:00–01:00 등 placeholder.
  - Q. 객실 변경·취소 정책은? / A. 체크인 7일 전까지 무료 취소, 이후 1박 부과 등.
  - Q. 반려동물·어린이 동반이 가능한가요? / A. 어린이 환영, 반려동물 별도 객실 한정 등.
- `.faq__list` = flex column, border-top hairline, 각 item 사이 hairline divider
- `.faq__item` = grid 2-col (~80px 모노 넘버 + 1fr Q+A), padding 32px 0
- `.faq__num` = 모노 11px brass 또는 muted
- `.faq__qa` = flex column, gap 12px
- `.faq__q` = clamp(18, 2vw, 24)px, weight 500
- `.faq__a` = body 16px, color: text-muted
- 진입 모션: Reveal stagger (5개 item, delay 0 / 0.1 / 0.2 / 0.3 / 0.4)
- 디스플레이 없음 — 안내성

**Patterns to follow:**
- `components/sections/Interior.tsx` 의 `.amenities__list` 의 hairline-only divider 패턴 (배경 0, 라운드 0)
- ChapterAnchor + Reveal 시퀀스 — 다른 섹션과 동일

**Test scenarios:**
- 챕터 라벨 `( 06 / FAQ )` 노출
- 5개 Q+A 모두 hairline 디바이더로 구분 (배경 0, accordion 없음)
- Q 가 visible (펼친 상태) — 클릭/탭 인터랙션 없음
- 좌측 모노 넘버 ( 01 ) ~ ( 05 ) 정렬
- 모바일 (≤720px) 모노 넘버 컬럼이 좁아지거나 위/아래로 재배치
- FAQ 직후 곧바로 Footer 렌더 (CTA 섹션 부재 ✓)

**Verification:**
- `npm run dev` → `localhost:3000` → 05 AMENITY 와 06 FAQ 사이 운율 변화 (사진 갤러리 → 텍스트 안내)
- 모든 Q 가 즉시 보임 (펼친 상태)
- accordion / details / button 인터랙션 0
- 페이지 끝까지 단일 ivory 유지
- Footer 가 06 FAQ 직후 자연스럽게 닫힘

## System-Wide Impact

- **Interaction graph:** 두 섹션 모두 순수 프레젠테이션. 라우트/스토어/데이터 페치 0
- **State lifecycle risks:** Reveal IntersectionObserver 인스턴스 추가 (AMENITY 5 + FAQ 5 = 10개). 모바일 GPU 부담 무시 가능
- **API surface parity:** `/amenities`, `/faq` 라우트는 StubPage 그대로
- **CSS surface:** `.amenities-gallery` 와 INTERIOR 의 `.amenities__list` 는 별개 — 이름 비슷하지만 다른 비주얼 (gallery = 사진, list = 텍스트). 향후 정리 플랜에서 네이밍 일관성 고려

## Risks & Dependencies

- **R-A. Hero/Concept dual-accent 잔재** — 그대로. 정리는 별도 플랜
- **R-B. AMENITY 사진 placeholder 톤 비균질** — 5장 picsum 시드별 톤 들쭉날쭉할 수 있음. saturate 92% 필터로 가린 뒤 실촬 입수 시 교체. 톤이 너무 튀면 시드 변경
- **R-C. FAQ placeholder 답변 정확성** — 임시 답변. 호텔 공식 정보 입수 후 교체. 코드 주석에 TODO 명시
- **R-D. INTERIOR 텍스트 리스트 + AMENITY 갤러리 = 같은 어메니티 두 번** — 의도적 이중 노출. 사장님 의도 확정. 다만 만약 콘텐츠 풀에서 어색하면 INTERIOR 리스트를 트림하거나 AMENITY 만 남기는 정리 필요
- **R-E. ROOMS 부재** — 호텔 홈페이지에 룸이 없는 것은 일반 룰 위반. `/rooms` 라우트는 살아 있으나 홈에선 노출 안 됨. SEO/UX 영향 모니터링 필요. 별도 플랜에서 부활 가능

## Documentation / Operational Notes

- AMENITY + FAQ 출하 후 본 플랜 frontmatter `status: active` → `completed`
- 페이지 흐름 변경 — 5섹션(HERO/CONCEPT/EXT/INT/ROOMS) → 6섹션(HERO/CONCEPT/EXT/INT/AMN/FAQ). README 업데이트 권장 (별도 small change)
- DESIGN_GUIDE v0.2 락 시 새 흐름 반영 필요 (별도 플랜)

## Sources & References

- 디자인 레퍼런스: aman.com (균일 카드 갤러리 / 정적 안내), dddhotel.jp (매거진 운율)
- 내부 자산: `/Users/choejeong-won/Desktop/design_fold/` — CHIRO Design System v1.0
- 기존 가이드: `DESIGN_GUIDE.md` v0.1
- 직전 출하: `components/sections/Interior.tsx`, `app/globals.css`
- 직전 플랜: `docs/plans/2026-04-27-002-feat-interior-section-plan.md` (status: completed)
- 기존 패턴: `components/sections/Exterior.tsx`, `components/Reveal.tsx`, `components/ChapterAnchor.tsx`, `app/globals.css` 의 `.photo`, `.amenities__list`
