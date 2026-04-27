import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__masthead">
        <div className="mono">( WYNDHAM SONGJEONG — 2026 / SS )</div>
        <div className="mono">( EST. 2026 · BUSAN )</div>
      </div>

      <div className="footer__cols">
        <div className="footer__col">
          <h4>Address</h4>
          <ul>
            <li>부산광역시 해운대구 송정동</li>
            <li>송정해변로 일원</li>
            <li className="mono" style={{ marginTop: 8 }}>
              N 35.1789° / E 129.2009°
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Visit</h4>
          <ul>
            <li>
              <Link href="/concept">CONCEPT</Link>
            </li>
            <li>
              <Link href="/rooms">ROOMS</Link>
            </li>
            <li>
              <Link href="/building">BUILDING</Link>
            </li>
            <li>
              <Link href="/dining">DINING</Link>
            </li>
            <li>
              <Link href="/amenities">AMENITIES</Link>
            </li>
            <li>
              <Link href="/location">LOCATION</Link>
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Reach</h4>
          <ul>
            <li>+82 51 000 0000</li>
            <li>stay@wyndham-songjeong.com</li>
            <li className="mono" style={{ marginTop: 8 }}>
              24 / 7 CONCIERGE
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Follow</h4>
          <ul>
            <li>
              <Link href="#">IG</Link>
            </li>
            <li>
              <Link href="#">YT</Link>
            </li>
            <li>
              <Link href="#">K</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="mono">( © 2026 — WYNDHAM SONGJEONG · ALL RIGHTS RESERVED )</div>
        <div className="mono">
          <Link href="#">PRIVACY</Link> · <Link href="#">TERMS</Link>
        </div>
      </div>
    </footer>
  );
}
