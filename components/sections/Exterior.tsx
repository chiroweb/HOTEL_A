import { Reveal } from "../Reveal";
import { ChapterAnchor } from "../ChapterAnchor";

export function Exterior() {
  return (
    <section className="container section" id="exterior">
      <Reveal>
        <ChapterAnchor
          number="03"
          label="EXTERIOR"
          description="송정 — 도시와 바다가 만나는 외피"
        />
      </Reveal>

      <Reveal className="exterior__media photo photo--warm">
        <img
          src="/assets/exterior-from-sea.png"
          alt="송정 — 호텔 외관과 바다, 해질녘"
          loading="lazy"
        />
        <span className="mono-pill mono-pill--warm photo__cap">
          ( 03 — DUSK / 송정 )
        </span>
      </Reveal>

      <div className="exterior__grid">
        <Reveal className="exterior__display">
          <h2 className="display-kr">
            바다가 첫 줄을,<br />빛이 마침표를.
          </h2>
        </Reveal>

        <Reveal className="exterior__body" delay={0.15}>
          <p className="body">
            송정의 새벽은 바다 위에 가장 먼저 도착하고, 도시의 빛은 가장 늦게
            사라집니다. 윈덤 송정은 자연과 도시가 마주 서는 외피 한 면을 두른
            호텔입니다.
          </p>
          <p className="mono exterior__meta">
            ( 송정 · 19F · 240 ROOMS )
          </p>
        </Reveal>
      </div>
    </section>
  );
}
