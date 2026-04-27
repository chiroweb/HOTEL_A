import Link from "next/link";
import { Brand } from "./Brand";

export function Header() {
  return (
    <header className="header">
      <div className="header__left">
        <button className="header__btn" type="button" aria-label="Menu">
          <span className="menu-glyph" aria-hidden>
            <i />
          </span>
          <span>MENU</span>
        </button>
      </div>

      <Brand />

      <div className="header__right">
        <Link href="#lang" className="header__lang no-underline">
          EN<span className="sep">/</span>KO
        </Link>
        <Link href="/book" className="cta no-underline">
          <span>RESERVE</span>
          <span className="cta__arrow">→</span>
        </Link>
      </div>
    </header>
  );
}
