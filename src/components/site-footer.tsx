import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/" className="footer-brand">{profile.studio}<span>®</span></Link>
      <p>장면과 장면 사이, 이야기를 편집합니다.</p>
      <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
      <small>© 2026 {profile.name}. ALL RIGHTS RESERVED.</small>
    </footer>
  );
}
