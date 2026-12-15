import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { categories } from "@/data/categories";
import { publishedWorks } from "@/data/works";
import { WorkCard } from "@/components/work-card";

export const metadata: Metadata = { title: "작업" };

export default function WorksPage({ searchParams }: PageProps<"/works">) {
  return (
    <div className="page-shell works-page">
      <div className="eyebrow"><span>SELECTED WORKS</span><span>2024 — 2026</span></div>
      <div className="page-heading-row"><div><p className="section-kicker">작업 아카이브</p><h1>작업<span className="heading-period">.</span></h1></div><p className="heading-note">기억에 남는 장면과<br />그 장면을 만든 과정.</p></div>
      <Suspense fallback={<div className="filter-row" aria-busy="true" />}>
        <WorksResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function WorksResults({ searchParams }: Pick<PageProps<"/works">, "searchParams">) {
  const { category } = await searchParams;
  const selected = typeof category === "string" && categories.some((item) => item.id === category) ? category : "all";
  const filtered = selected === "all" ? publishedWorks : publishedWorks.filter((work) => work.category === selected);
  return (
    <>
      <div className="filter-row" aria-label="분야별 작업 필터">
        {categories.map((item) => <Link key={item.id} href={item.id === "all" ? "/works" : `/works?category=${item.id}`} aria-current={selected === item.id ? "page" : undefined} className="filter-chip">{item.label}<span>{item.id === "all" ? publishedWorks.length : publishedWorks.filter((work) => work.category === item.id).length}</span></Link>)}
      </div>
      {filtered.length ? <div className="work-grid">{filtered.map((work, index) => <WorkCard key={work.slug} work={work} index={index} />)}</div> : <div className="empty-state"><p>아직 이 분야의 작업을 준비 중입니다.</p><Link href="/works">전체 작업 보기 ↗</Link></div>}
    </>
  );
}
