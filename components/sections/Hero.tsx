import { Reveal } from "../Reveal";

export function Hero() {
  return (
    <section className="hero" id="welcome">
      <Reveal immediate>
        <div className="hero__media">
          <video autoPlay loop muted playsInline preload="auto">
            <source
              src="https://chiro-web.s3.ap-northeast-2.amazonaws.com/hotel_A/hero-reel.mp4"
              type="video/mp4"
            />
          </video>
          <span className="mono-pill mono-pill--warm media-cap">( 01 — REEL )</span>
        </div>
      </Reveal>

      <Reveal immediate delay={0.15}>
        <div className="hero__meta">
          <div className="mono">( 송정 — N 35.1789° / E 129.2009° )</div>
          <div className="mono">( SCROLL ↓ )</div>
        </div>
      </Reveal>
    </section>
  );
}
