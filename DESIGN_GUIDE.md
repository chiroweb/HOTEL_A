---
project: hotel_win
version: v0.1
date: 2026-04-25
status: locked
---

# Hotel Win — Design Guide v0.1

> 매거진 톤의 프리미엄 호텔 브랜드 사이트.
> 아이보리 베이스 위에서 사진과 타이포가 같은 위계로 자리잡는 에디토리얼 시스템.
> 모든 결정의 기준: **절제(restraint)** 와 **정밀(precision)**. 의심되면 더 비우고 더 단순하게.

---

## 0. CSS 변수 (복붙용)

```css
:root {
  /* Color — Base */
  --bg:          #F4F0E6;
  --bg-subtle:   #EDE8DB;
  --text:        #0A0A0A;
  --text-muted:  #6B6258;
  --hairline:    #D8D2C2;

  /* Color — Dual Accent (1px 디테일에만) */
  --accent-warm: #7A6A4F;   /* brass — 인테리어/골드 챕터 */
  --accent-cool: #1E2A3F;   /* navy  — 외관/미디어파사드 챕터 */

  /* Spacing — 8px base */
  --space-xs:   4px;
  --space-sm:   8px;
  --space-md:  12px;
  --space:     16px;
  --space-lg:  24px;
  --space-xl:  32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  --space-4xl: 80px;
  --space-5xl: 120px;
  --space-6xl: 160px;
  --space-7xl: 200px;

  /* Layout */
  --container-max: 1560px;
  --margin-desktop: 80px;
  --margin-tablet:  48px;
  --margin-mobile:  20px;

  /* Motion */
  --ease:             cubic-bezier(0.25, 0.1, 0.25, 1);
  --duration-reveal:  0.7s;
  --duration-hover:   0.4s;
  --stagger-default:  0.08s;
  --stagger-hero:     0.15s;
}
```

---

## 1. Brand Voice
- 한국어 **존댓말** / 영문 디스플레이 **대문자**
- 짧은 문장. 형용사 최소화. **느낌표·이모지 금지**
- 톤: 헤리티지 · 정밀 · 문장 단위의 머무름 (literary)

---

## 2. Color System

### Base — Ivory Mono
| Role | HEX | Use |
|---|---|---|
| BG Primary | `#F4F0E6` | 모든 섹션 베이스 |
| BG Subtle | `#EDE8DB` | 톤차로 섹션 구분 (선택적) |
| Text Primary | `#0A0A0A` | 본문·헤딩·디스플레이 |
| Text Muted | `#6B6258` | 캡션·메타·보조 |
| Hairline | `#D8D2C2` | 1px 디바이더 |

### Dual Accent — Chapter Signal
| Role | HEX | Use |
|---|---|---|
| Accent Warm (brass) | `#7A6A4F` | 인테리어/골드 챕터 캡션·언더라인 |
| Accent Cool (navy)  | `#1E2A3F` | 외관/미디어파사드/야경 챕터 캡션·언더라인 |

**룰**
- ❌ 다크 배경 절대 금지
- ❌ 그라디언트, 드롭섀도우, glow
- ✅ 액센트는 **1px 디테일에만** (텍스트·테두리·언더라인). 면적 채우기 금지

---

## 3. Typography

### Stack
- **Display + Body**: Pretendard Variable (100–900)
- **Caption + Mono**: JetBrains Mono (400, 500)
- ❌ **세리프 폰트 일체 금지** (Playfair·Cormorant·Times·etc.)

### Scale
| Token | Font | Weight | Size | Line | Letter | Notes |
|---|---|---|---|---|---|---|
| Display Hero | Pretendard | 900 | clamp(72, 13vw, 200)px | 0.88 | -0.055em | 영문 대문자 |
| Display KR | Pretendard | 200 | clamp(26, 3.2vw, 44)px | 1.10 | -0.020em | 한글 디스플레이 |
| Quote / Lead | Pretendard | 200/600 mix | clamp(22, 2.4vw, 38)px | 1.22 | -0.025em | 본문 강조 (em 600) |
| Body | Pretendard | 400 | 15–17px | 1.85(KR)/1.70(EN) | 0.01em | |
| Body Small | Pretendard | 400 | 13–14px | 1.70 | 0.01em | 보조 본문 |
| Caption Mono | JetBrains Mono | 400 | 11px | 1.40 | 0.14em | 대문자, `( LABEL )` |
| Button | Pretendard | 500 | 12–14px | 1.0 | 0.06em | 대문자 |

### Korean Rules
```css
.kr, [lang="ko"] { word-break: keep-all; }
```
- 한글 단독 line-height 1.85, 영문 단독 1.70
- 한·영 혼용 시 letter-spacing 0.01em (디스플레이는 0)
- 한자 사용 안 함

### 매거진 분위기 만드는 핵심 4가지 (세리프 없이)
1. **극단적 웨이트 대비** — 한 화면에 100과 900 공존
2. **모노 캡션 `( LABEL )`** — 모든 섹션 앵커, 사진 캡션, 메타 표기. 세리프 자리를 대체하는 시그니처
3. **숫자를 디자인 오브젝트로** — 룸 번호·연도·층수를 큰 사이즈 weight 100으로
4. **세로 한글** — 단 한 곳에만 (예: 푸터 또는 사이드바)

---

## 4. Layout & Spacing

### Container
| Breakpoint | Margin | Container |
|---|---|---|
| Mobile (<720px) | 20px | 100% - 40px |
| Tablet (720–1023) | 48px | 100% - 96px |
| Desktop (1024–1559) | 80px | 100% - 160px |
| Wide (1560+) | center | max 1560px |

### Section Rhythm
- 섹션 vertical padding: **120–200px** (`--space-5xl` ~ `--space-7xl`)
- 컬럼 gap: **32px** (`--space-xl`)
- 12-column 비대칭 그리드
- L↔R 교차, full-bleed로 리듬 끊기

### Border Radius
- **모든 요소 0** — 단호한 매거진 그리드
- 예외 없음 (버튼·인풋·이미지·카드 모두 직각)

---

## 5. Buttons & Links

> 솔리드 버튼·컬러 채우기 **전면 금지**. 모든 액션은 텍스트 기반.

### Primary CTA (예: BOOK)
```
┌─────────────────────────────┐
│  BOOK A STAY            →   │
└─────────────────────────────┘
```
- 1px solid `--text` 보더, 라운드 0
- Pretendard 500, 13px, uppercase, letter-spacing 0.08em
- 패딩 `var(--space)` `var(--space-lg)` (16px 24px)
- 호버: 배경 `--text`, 텍스트 `--bg` 반전, `--duration-hover` ease

### Inline / Nav Link
- 텍스트만 + 좌→우 underline 채움
- 색: `--text-muted` 기본, 호버 `--text`
- 외부 링크: 텍스트 뒤 `↗` 모노 글리프

```css
a {
  color: var(--text-muted);
  text-decoration: none;
  background: linear-gradient(currentColor, currentColor) 0 100%/0% 1px no-repeat;
  transition: background-size var(--duration-hover) var(--ease),
              color var(--duration-hover) var(--ease);
}
a:hover { background-size: 100% 1px; color: var(--text); }
```

---

## 6. Forms & Inputs

> 박스 없음. 언더라인 only.

### Input
```
( CHECK-IN )
─────────────────
2026 / 04 / 25
```
- 1px solid `--hairline` **하단 보더만**
- 포커스: 보더 `--text` (검정), 0.3s ease
- Pretendard 400, **16px** (모바일 줌 방지)
- 패딩: 12px 0 (좌우 0)
- 라벨: 위에 mono 캡션 `( LABEL )` 포맷

### Date / Select
- 네이티브 우선 (한국 사용자 친화)
- 커스텀 시 동일한 헤어라인 그리드 + 라운드 0
- 화살표는 `↓` 모노 유니코드, 우측 끝

### 금지
- ❌ box-shadow, border-radius, fill background
- ❌ floating label, placeholder-as-label
- ❌ 컬러 인디케이터 (에러조차 텍스트로)

---

## 7. Photography System

### 종횡비 카탈로그
- ✅ `3:4` `4:5` `3:2` `5:4` `1:1` `16:10`
- ❌ `16:9` (영상 톤이라 매거진과 충돌)
- 한 섹션 안 최소 2개 이상 다른 비율 사용

### Color Grading (단일)
```css
filter: saturate(92%) contrast(1.04) brightness(0.99);
```
- ❌ 듀오톤·세피아·그레이스케일 일체 금지
- 호텔의 **블루 파사드 + 골드 인테리어** 정체성 보존이 최우선
- 페이지 전체 5% multiply 그레인 오버레이로 통일감

### 캡션 (필수)
- 모든 사진 하단 좌측에 `( ## — LABEL )` mono pill
- 챕터 클래스로 액센트:
  - `.photo--warm` → brass 테두리·텍스트
  - `.photo--cool` → navy 테두리·텍스트
  - 무클래스 → neutral hairline

### Sourcing 룰
- **메인 콘텐츠는 100% 사진**. 일러스트레이션 메인 사용 금지
- 일러스트 허용 위치: 헤리티지 크레스트, 룸 플로어플랜, 동네 핸드드로잉 맵, 메뉴/엽서 모티프
- 촬영 매뉴얼: 자연광 우선, 인공광 시 5500K+, 후보정 톤 통일

### Loading
- `loading="lazy"` (헤로 제외)
- 플레이스홀더: `--bg-subtle` 솔리드 (스켈레톤 시머 ❌)
- Next.js `<Image>` `sizes` 속성 명시 필수

---

## 8. Motion

### 단일 모션 언어 — 절대 추가 금지
```
Reveal:   opacity 0→1, translateY 40px→0
Duration: --duration-reveal (0.7s)
Stagger:  --stagger-default (0.08s) / --stagger-hero (0.15s)
Easing:   --ease  cubic-bezier(0.25, 0.1, 0.25, 1)
Trigger:  IntersectionObserver, threshold 0.18
```

### Hover (단순)
- 링크 underline 채움: `--duration-hover` ease
- 버튼 색상 반전: `--duration-hover` ease
- 캡션 액센트: 0.25s ease

### 금지
- ❌ 패럴랙스, 줌, 스크럽, 핀, scroll-driven horizontal
- ❌ 커스텀 커서, 마우스 트레일, 호버 시 사진 zoom
- ❌ 섹션마다 다른 모션 (단일 언어 유지)

---

## 9. Header / Navigation

- `position: fixed`, top 0
- 패딩: 22px 80px (D) / 18px 48px (T) / 14px 20px (M)
- 1px `--hairline` 하단 보더
- 배경: `rgba(244, 240, 230, 0.78)` + `backdrop-filter: blur(12px)`
- 좌측: 마스트헤드 mono `( HOTEL WIN — 2026 / SS )`
- 우측: 메뉴 (mono 캡션 스타일, 28px gap)

### Mobile Menu
- 햄버거 → **풀스크린 오버레이** (ivory BG)
- 아이템: Pretendard 500, 32px, 좌측 정렬, vertical gap 32px
- 카테고리 위 mono 캡션 라벨
- 닫기: 우상단 `✕` 모노 글리프
- 페이드인 0.4s

---

## 10. Footer / Colophon

> 인쇄 매거진의 마스트헤드처럼.

- 1px `--hairline` 디바이더 위에 배치
- 좌측: 주소·전화·시간 (Pretendard 400, 14px)
- 중앙: 메뉴 미러
- 우측: 소셜 (텍스트 약자 `IG` `YT` `K`)
- 최하단: mono `( © HOTEL WIN — DESIGNED 2026 / SEOUL )`

---

## 11. Iconography

> **아이콘 라이브러리 사용 금지.** Material·FA·Lucide·Heroicons 일체.

허용 글리프 (mono 유니코드만):
- 화살표: `→ ← ↑ ↓ ↗ ↘`
- 구분: `─ ・ ※ ⁄ /`
- 닫기: `✕`
- SNS: 텍스트 약자 `IG` `YT` `FB` `K` (카카오)

---

## 12. Z-Index Scale

| Layer | Value |
|---|---|
| Base | 0 |
| Sticky elements | 10 |
| Header | 50 |
| Modal / Dialog | 80 |
| Mobile menu overlay | 90 |
| Grain overlay | 100 |
| Toast / Notification | 120 |

---

## 13. Antipatterns — Forbidden List

1. ❌ 다크 배경 / 다크 섹션 / 다크모드 토글
2. ❌ 세리프 폰트 사용
3. ❌ 섹션마다 다른 모션 (단일 리빌만)
4. ❌ 그라디언트, 드롭섀도우, glow
5. ❌ 솔리드 버튼, 컬러 면적 채우기
6. ❌ 일러스트레이션을 메인 콘텐츠 이미지로
7. ❌ 듀오톤·세피아 사진 필터
8. ❌ 라운드 코너 (모든 요소 라운드 0)
9. ❌ 16:9 사진 비율
10. ❌ 아이콘 라이브러리
11. ❌ 3컬럼 균등 카드 그리드, 지그재그 반복, AI 일러스트, 스톡 클리셰
12. ❌ 느낌표, 이모지, 과장된 카피
13. ❌ 커스텀 커서, 마우스 트레일, 패럴랙스, 스크럽 모션
14. ❌ 스켈레톤 시머 로더
15. ❌ 호버 시 이미지 줌 / 컬러 인버트 (액센트 underline 외)

---

## 14. Reference

| 항목 | 출처 |
|---|---|
| 레이아웃·매거진 톤 | dddhotel.jp |
| 베이스 토큰 시스템 | CHIRO77812 / DESIGN_GUIDE v2 (Cream-Heritage 변형) |
| 헤리티지 무드 | ZIGU (CHIRO GOLF 1978) |
| 에디토리얼 무드 | NBPKOREA / N_CF |
| 호텔 정체성 컬러 레퍼런스 | WYNDHAM 블루 LED + EXORDIUM 골드 크라운 |
| 살아있는 프로토타입 | `./prototype-hero.html` |

---

## 15. Open Questions (Deferred to Build Phase)

다음 단계에서 검증·결정할 항목:

- **[Photo]** 실제 호텔 촬영 사진 입수 후 `saturate 92%` 그레이딩이 충분한지 재검증
- **[Build]** Next.js 14 vs 15 / Tailwind v4 / 빌드 타깃 결정
- **[CMS]** Sanity 도입 여부 (브랜드 가이드 톤 유지하면서 콘텐츠 입력 효율화)
- **[Booking]** 부킹 폼 백엔드 (Sanity? Onda? PMS 직접 연동?)
- **[i18n]** 한·영 라우팅 전략 (`/ko`, `/en` vs middleware)
- **[Performance]** Pretendard Variable + JetBrains Mono 로딩 최적화 전략

---

> **유지 룰**: 새로운 컴포넌트·섹션 추가 시 이 가이드의 토큰만 사용. 새 토큰이 필요하다고 느껴지면 먼저 **기존 토큰으로 풀 수 없는지** 다시 확인. 가이드 위반은 PR에서 거부.
