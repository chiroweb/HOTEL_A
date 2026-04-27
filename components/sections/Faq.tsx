import { Reveal } from "../Reveal";
import { ChapterAnchor } from "../ChapterAnchor";

// TODO: replace with official FAQ content
const faqs = [
  {
    q: "체크인은 몇 시부터 가능한가요?",
    a: "체크인은 15:00 부터, 체크아웃은 11:00 입니다. 얼리 체크인과 레이트 체크아웃은 객실 컨디션에 따라 사전에 안내드립니다.",
  },
  {
    q: "발렛 파킹이 제공되나요?",
    a: "24시간 발렛 서비스를 제공합니다. 투숙객은 컴플리멘터리, 외부 방문은 1시간 단위 요금이 부과됩니다.",
  },
  {
    q: "어메니티 이용 시간은 어떻게 되나요?",
    a: "POOL · SPA · FITNESS 06:00 — 22:00, BAR 17:00 — 01:00, BISTRO 06:30 — 22:00 으로 운영합니다.",
  },
  {
    q: "객실 변경 또는 취소 정책은 어떻게 되나요?",
    a: "체크인 7일 전까지 무료 취소가 가능하며, 이후 1박 요금이 부과됩니다. 시즌 객실은 별도 정책이 적용됩니다.",
  },
  {
    q: "어린이나 반려동물 동반이 가능한가요?",
    a: "어린이는 모든 객실에서 환영합니다. 반려동물은 펫 프렌들리 객실에 한해 동반이 가능하며, 별도 안내가 필요합니다.",
  },
];

export function Faq() {
  return (
    <section className="container section" id="faq">
      <Reveal>
        <ChapterAnchor
          number="06"
          label="FAQ"
          description="자주 묻는 질문"
        />
      </Reveal>

      <div className="faq__list">
        {faqs.map((item, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <Reveal key={num} className="faq__item">
              <span className="faq__num mono">( {num} )</span>
              <div className="faq__qa">
                <h3 className="faq__q">{item.q}</h3>
                <p className="faq__a body body-muted">{item.a}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
