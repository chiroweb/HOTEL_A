import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand no-underline" aria-label="WYNDHAM Songjeong — Home">
      <div className="brand__ornament" aria-hidden />
      <div className="brand__name">WYNDHAM</div>
      <div className="brand__sub mono">( SONGJEONG · BUSAN )</div>
    </Link>
  );
}
