# WYNDHAM Songjeong

송정 랜드마크 호텔 — Wyndham Songjeong, Busan.
매거진 톤의 프리미엄 호텔 브랜드 사이트.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` 토큰)
- Pretendard Variable (CDN) + JetBrains Mono (next/font/google)
- Vanilla CSS reveal motion (IntersectionObserver)
- next/image
- 디자인 시스템 락인: `DESIGN_GUIDE.md`

## Run

```bash
npm install
npm run dev
```

→ http://localhost:3000

## 페이지 구조

```
/                홈 (9 챕터: Hero → Concept → Building → Rooms → Dining
                       → Amenities → Location → Journal → Reserve)
/concept         브랜드 / 머무름의 정의
/building        건축 / 미디어 파사드
/rooms           스위트 인덱스 (4 타입)
/rooms/[id]      개별 스위트 (예정)
/dining          F&B 인덱스
/dining/[outlet] 개별 레스토랑·바 (예정)
/amenities       어메니티 전체
/location        송정 동네 가이드
/journal         에디토리얼 인덱스
/journal/[slug]  아티클 (예정)
/offers          시즌 패키지
/book            예약
```

## 디렉토리

```
app/                  Next.js App Router (각 라우트 + layout + globals)
components/           재사용 컴포넌트 (Header / Brand / Footer / Reveal / ChapterAnchor / StubPage)
components/sections/  홈페이지 9개 챕터 섹션
public/assets/        정적 이미지 (호텔 사진, 마크 등)
docs/prototypes/      v1·v2 HTML 프로토타입 (참고용)
DESIGN_GUIDE.md       디자인 시스템 v0.1 (locked)
```

## 디자인 룰 (요약)

- **컬러**: 아이보리 `#F4F0E6` 베이스 + 검정 `#0A0A0A` + 듀얼 액센트 (brass / navy)
- **타이포**: Pretendard 단일 패밀리 + JetBrains Mono 캡션. 세리프 금지
- **레이아웃**: 12-column 비대칭, 최대 1560px, 라운드 0
- **모션**: 단일 fade + translateY 리빌만
- **사진**: `saturate(92%) contrast(1.04)` 만, 듀오톤·세피아 금지
- **버튼**: 솔리드 금지, 1px 보더 + 텍스트 + 화살표
- **금기**: 다크 배경, 세리프, 그라디언트, 라운드, 아이콘 라이브러리

전체 룰: [`DESIGN_GUIDE.md`](./DESIGN_GUIDE.md)

## 비디오 교체 (히어로)

`components/sections/Hero.tsx`의 placeholder 블록을 아래로 교체:

```tsx
<div className="hero__media">
  <video autoPlay muted loop playsInline poster="/assets/hero-poster.jpg" className="editorial">
    <source src="/assets/hero-reel.mp4" type="video/mp4" />
  </video>
  <span className="mono-pill mono-pill--cool media-cap">( 01 — REEL )</span>
</div>
```

## 다음 단계 (Phase 2 예정)

- Sanity CMS + Studio 임베드 (`/studio`)
- next-intl (한·영 라우팅)
- 실제 호텔 사진 교체
- 부킹 폼 백엔드 연동
- `/rooms/[id]`, `/journal/[slug]`, `/dining/[outlet]` 동적 라우트
