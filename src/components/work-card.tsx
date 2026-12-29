import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/data/works";
import { categoryLabel } from "@/data/works";
import { usesContainedImages } from "@/data/categories";

export function WorkCard({ work, index }: { work: Work; index: number }) {
  return (
    <article className="work-card">
      <Link href={`/works/${work.slug}`} className="work-card-link">
        <div className={`work-thumb ${work.category === "poster" ? "work-thumb-poster" : usesContainedImages(work.category) ? "work-thumb-detail" : ""}`}>
          <Image src={work.thumbnail.src} alt={work.thumbnail.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" priority={index < 2} unoptimized={work.thumbnail.src.startsWith("https://img.youtube.com/")} />
          <span className="thumb-index">0{index + 1}</span>
          <span className="thumb-arrow" aria-hidden="true">↗</span>
        </div>
        <div className="work-card-meta"><span>{categoryLabel(work.category)}</span><span>{work.period}</span></div>
        <h3>{work.title}</h3>
        <p>{work.summary}</p>
      </Link>
    </article>
  );
}
