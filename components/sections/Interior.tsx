import { Reveal } from "../Reveal";
import { ChapterAnchor } from "../ChapterAnchor";

// TODO: replace with official facility data
const amenities = [
  "INFINITY POOL · 19F",
  "WINDOW BISTRO · 19F",
  "PARALLEL BAR · 1F",
  "SPA & SAUNA · 1F",
  "FITNESS · 18F",
  "CONCIERGE · 1F",
];

export function Interior() {
  return (
    <section className="container section" id="interior">
      <Reveal>
        <ChapterAnchor
          number="04"
          label="INTERIOR"
          description="머무는 동안의 호흡"
        />
      </Reveal>

      <div className="interior__pair">
        <Reveal className="interior__media photo photo--warm">
          <img
            src="/assets/interior-facade-led.png"
            alt="미디어 파사드 — 19층 LED 디테일, 야간"
            loading="lazy"
          />
          <span className="mono-pill mono-pill--warm photo__cap">
            ( 04 — FAÇADE )
          </span>
        </Reveal>
        <Reveal className="interior__pair-meta" delay={0.15}>
          <p className="num">0:42 AM</p>
          <p className="mono">( 19F · MEDIA FACADE · 2400㎡ )</p>
          <p className="mono">( 푸른 빛이 가장 늦게 닫히는 시간 )</p>
        </Reveal>
      </div>

      <div className="interior__grid">
        <Reveal className="interior__display">
          <h2 className="display-kr">
            불을 끄지 않는<br />시간.
          </h2>
        </Reveal>

        <Reveal className="interior__body" delay={0.15}>
          <p className="body">
            송정의 밤은 가장 높은 곳에서 가장 늦게 닫힙니다. 19층의 푸른 빛은
            창을 넘어 객실 안까지 흘러 들어와, 잠들기 전의 마지막 페이지가 되어
            머무릅니다.
          </p>
        </Reveal>
      </div>

      <Reveal>
        <ul className="amenities__list interior__amenities">
          {amenities.map((line, i) => {
            const num = String(i + 1).padStart(2, "0");
            return (
              <li key={num}>
                <span className="num">( {num} )</span>
                <span>{line}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <div className="interior__pair interior__pair--right">
        <Reveal className="interior__pair-meta" delay={0.15}>
          <p className="num">22:00</p>
          <p className="mono">( 1F · LOUNGE )</p>
          <p className="mono">( 머무름이 깊어지는 시간 )</p>
        </Reveal>
        {/* TODO: replace with actual interior gold/lounge detail photo (3:2) */}
        <Reveal className="interior__detail photo photo--warm" delay={0.3}>
          <img
            src="https://picsum.photos/seed/wyndham-lounge-gold/1500/1000"
            alt="라운지 — 골드 인테리어 디테일"
            loading="lazy"
          />
          <span className="mono-pill mono-pill--warm photo__cap">
            ( 05 — LOUNGE )
          </span>
        </Reveal>
      </div>
    </section>
  );
}
