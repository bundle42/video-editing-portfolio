import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={`${profile.studio} 홈`}>
        <span className="brand-mark" aria-hidden="true">
          C.
        </span>
        <span>
          {profile.studio}
          <small>VISUAL PORTFOLIO</small>
        </span>
      </Link>
      <nav aria-label="주 메뉴" className="main-nav">
        <Link href="/works">작업</Link>
        <Link href="/about">소개</Link>
        <a href={`mailto:${profile.email}`} className="nav-contact">
          연락하기 <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
