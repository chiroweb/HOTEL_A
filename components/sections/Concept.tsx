import Link from "next/link";
import { Reveal } from "../Reveal";
import { ChapterAnchor } from "../ChapterAnchor";

export function Concept() {
  return (
    <section className="container section" id="concept">
      <Reveal>
        <ChapterAnchor number="02" label="CONCEPT" description="브랜드 / 머무름의 정의" />
      </Reveal>

      <div className="concept__grid">
        <Reveal className="concept__display">
          <h2 className="display-kr" style={{ marginBottom: 16 }}>
            머무름이 문장이 되는 곳.
          </h2>
          <p className="mono" style={{ marginTop: 8 }}>
            ( WHERE YOUR STAY BECOMES A SENTENCE )
          </p>
        </Reveal>

        <Reveal className="concept__photo-a photo photo--warm" delay={0.15}>
          <img
            src="/assets/concept-room-view.png"
            alt="객실에서 송정 바다를 바라보다"
            loading="lazy"
          />
          <span className="mono-pill mono-pill--warm photo__cap">( 02 — INTERIOR / 04:18 PM )</span>
        </Reveal>

        <Reveal className="concept__body">
          <p className="body" style={{ marginTop: 32 }}>
            송정의 파도 소리가 페이지 첫 줄이 되고, 미디어 파사드의 푸른 빛이 마침표가 됩니다.
            윈덤 송정은 머무는 모든 순간을 한 권의 책으로 기록합니다 — 자연과 도시가 마주치는
            가장 조용한 페이지에서.
          </p>
        </Reveal>

        <Reveal className="concept__photo-b photo" delay={0.3}>
          <img
            src="/assets/interior-couple-walk.png"
            alt="송정 산책로의 손님"
            loading="lazy"
          />
          <span className="mono-pill photo__cap">( 03 — STROLL / 송정 )</span>
        </Reveal>

        <Reveal className="concept__more" delay={0.4}>
          <Link href="/concept" className="mono">
            컨셉 전체 읽기 — READ THE FULL CONCEPT →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
