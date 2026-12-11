import Link from "next/link";

export default function NotFound() {
  return <div className="page-shell not-found"><p className="section-kicker">404 · PAGE NOT FOUND</p><h1>찾으시는 장면이<br />잠시 사라졌어요.</h1><p>주소를 다시 확인하거나 작업 목록으로 돌아가 주세요.</p><Link className="button-link" href="/works">작업 목록으로 돌아가기 ↗</Link></div>;
}
