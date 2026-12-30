import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { categoryLabel, publishedWorks } from "@/data/works";
import { usesContainedImages } from "@/data/categories";

type Props = PageProps<"/works/[slug]">;

export function generateStaticParams() {
  return publishedWorks.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = publishedWorks.find((item) => item.slug === slug);
  return work ? { title: work.title, description: work.summary, openGraph: { title: work.title, description: work.summary, images: [work.thumbnail.src] } } : {};
}

export default function WorkDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="page-shell detail-page" aria-busy="true" />}>
      <WorkDetailContent params={params} />
    </Suspense>
  );
}

async function WorkDetailContent({ params }: Props) {
  const { slug } = await params;
  const index = publishedWorks.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const work = publishedWorks[index];
  const previous = publishedWorks[index + 1];
  const next = publishedWorks[index - 1];

  return (
    <article className="page-shell detail-page">
      <Link href="/works" className="back-link">← 작업 목록</Link>
      <div className="detail-heading"><div><p className="section-kicker">{categoryLabel(work.category)} <span>·</span> {work.period}</p><h1>{work.title}<span className="heading-period">.</span></h1><p className="detail-summary">{work.summary}</p></div><span className="detail-count">{String(index + 1).padStart(2, "0")} / {String(publishedWorks.length).padStart(2, "0")}</span></div>
      <div className={`detail-media ${usesContainedImages(work.category) ? "detail-media-tall" : ""} ${work.category === "poster" ? "detail-media-poster" : ""}`}>
        {work.media.map((media, mediaIndex) => media.type === "image" ? <div className="detail-image" style={usesContainedImages(work.category) ? { width: media.width } : undefined} key={`${media.src}-${mediaIndex}`}><Image src={media.src} alt={media.alt} width={media.width} height={media.height} priority={mediaIndex === 0} sizes="(max-width: 900px) 100vw, 1100px" /></div> : <div className={`video-frame ${media.vertical ? "vertical" : ""}`} key={`${media.type}-${media.videoId}`}><iframe title={work.title} src={media.type === "youtube" ? `https://www.youtube-nocookie.com/embed/${media.videoId}` : `https://player.vimeo.com/video/${media.videoId}`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>)}
      </div>
      <div className="detail-information"><section className="detail-description"><p className="section-kicker">ABOUT THE PROJECT</p><p>{work.description}</p></section><dl className="project-facts"><div><dt>프로젝트</dt><dd>{work.client}</dd></div><div><dt>작업 기간</dt><dd>{work.period}</dd></div><div><dt>담당 업무</dt><dd>{work.role.map((item) => <span className="tag" key={item}>{item}</span>)}</dd></div><div><dt>사용 도구</dt><dd>{work.tools.map((item) => <span className="tag" key={item}>{item}</span>)}</dd></div></dl></div>
      {work.category === "video" && (
        <section className="video-notes" aria-label="영상 작업 기록">
          {([
            ["기획 의도", work.videoNotes?.planning],
            ["작업 과정", work.videoNotes?.process],
            ["피드백", work.videoNotes?.feedback],
          ] as const).map(([title, content]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{content || "내용을 준비 중입니다."}</p>
            </div>
          ))}
        </section>
      )}
      <nav className="work-pagination" aria-label="다른 작업">{previous ? <Link href={`/works/${previous.slug}`}><span>← 이전 작업</span><strong>{previous.title}</strong></Link> : <span />}{next ? <Link href={`/works/${next.slug}`} className="next-work"><span>다음 작업 →</span><strong>{next.title}</strong></Link> : <span />}</nav>
    </article>
  );
}
