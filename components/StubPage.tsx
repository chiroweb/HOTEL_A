import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";

type Props = {
  number: string;
  label: string;
  titleKr: string;
  titleEn: string;
};

export function StubPage({ number, label, titleKr, titleEn }: Props) {
  return (
    <>
      <Header />
      <main>
        <section className="stub">
          <div className="mono">
            ( {number} / {label} )
          </div>
          <h1 className="stub__title">{titleKr}</h1>
          <p className="mono">( {titleEn} )</p>
          <p className="body body-muted" style={{ maxWidth: 480, textAlign: "center", marginTop: 24 }}>
            이 페이지는 곧 공개됩니다. 작성중인 콘텐츠와 사진이 채워지면 이 자리에 펼쳐질 예정입니다.
          </p>
          <Link href="/" className="cta no-underline" style={{ marginTop: 24 }}>
            <span>BACK TO HOME</span>
            <span className="cta__arrow">←</span>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
