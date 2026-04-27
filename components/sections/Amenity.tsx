import { Reveal } from "../Reveal";
import { ChapterAnchor } from "../ChapterAnchor";

// TODO: replace 5 picsum placeholders with actual amenity-specific photography
//       (POOL · BAR · BISTRO · SPA · FITNESS — each 4:5 portrait, ~720×900 or larger)
const amenityPhotos = [
  { label: "POOL", floor: "19F", seed: "wyndham-pool-19f" },
  { label: "BAR", floor: "1F", seed: "wyndham-bar-1f" },
  { label: "BISTRO", floor: "19F", seed: "wyndham-bistro-19f" },
  { label: "SPA", floor: "1F", seed: "wyndham-spa-1f" },
  { label: "FITNESS", floor: "18F", seed: "wyndham-fitness-18f" },
];

export function Amenity() {
  return (
    <section className="container section" id="amenities">
      <Reveal>
        <ChapterAnchor
          number="05"
          label="AMENITIES"
          description="잠시 머무는 자리"
        />
      </Reveal>

      <div className="amenities-gallery">
        {amenityPhotos.map((item, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <Reveal
              key={item.label}
              className="amenities-gallery__item photo photo--warm"
              delay={i * 0.1}
            >
              <img
                src={`https://picsum.photos/seed/${item.seed}/720/900`}
                alt={`${item.label} — ${item.floor}`}
                loading="lazy"
              />
              <span className="mono-pill mono-pill--warm photo__cap">
                ( {num} · {item.label} )
              </span>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
