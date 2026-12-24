"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import type { Work } from "@/data/works";

export function HeroWorksCarousel({ works }: { works: Work[] }) {
  const [slide, setSlide] = useState<{
    index: number;
    previousIndex: number | null;
    direction: -1 | 1;
    revision: number;
  }>({ index: 0, previousIndex: null, direction: 1, revision: 0 });
  const [measuredRatios, setMeasuredRatios] = useState<Record<string, number>>({});
  const activeIndex = slide.index;

  const move = (direction: -1 | 1) => {
    setSlide((current) => ({
      index: (current.index + direction + works.length) % works.length,
      previousIndex: current.index,
      direction,
      revision: current.revision + 1,
    }));
  };

  useEffect(() => {
    if (works.length < 2) return;
    const timer = window.setTimeout(() => {
      setSlide((current) => ({
        index: (current.index + 1) % works.length,
        previousIndex: current.index,
        direction: 1,
        revision: current.revision + 1,
      }));
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [works.length, slide.revision]);

  if (works.length === 0) return null;
  const work = works[activeIndex];
  const ratio = work.thumbnail.width && work.thumbnail.height
    ? work.thumbnail.width / work.thumbnail.height
    : measuredRatios[work.thumbnail.src] ?? 4 / 3;
  const previous = works[(activeIndex - 1 + works.length) % works.length];
  const next = works[(activeIndex + 1) % works.length];

  const visual = (item: Work, index: number) => (
    <>
      <Image
        className="hero-work-image"
        src={item.thumbnail.src}
        alt={item.thumbnail.alt}
        fill
        sizes="(max-width: 760px) 65vw, 30vw"
        loading="eager"
        onLoad={(event) => {
          if (item.thumbnail.width && item.thumbnail.height) return;
          const image = event.currentTarget;
          if (image.naturalWidth && image.naturalHeight) {
            const measured = image.naturalWidth / image.naturalHeight;
            setMeasuredRatios((current) => current[item.thumbnail.src] === measured
              ? current : { ...current, [item.thumbnail.src]: measured });
          }
        }}
        unoptimized={item.thumbnail.src.startsWith("https://img.youtube.com/")}
      />
      <span className="hero-work-shade" />
      <span className="hero-work-caption">
        <span>{item.category.toUpperCase()} · {String(index + 1).padStart(2, "0")}/{String(works.length).padStart(2, "0")}</span>
        <strong>{item.title}</strong>
        <span>{item.summary}</span>
      </span>
    </>
  );

  const preview = (item: Work, direction: -1 | 1) => (
    <button
      type="button"
      className={`hero-preview ${direction === -1 ? "hero-preview-left" : "hero-preview-right"}`}
      onClick={() => move(direction)}
      aria-label={`${direction === -1 ? "이전" : "다음"} 작품 ${item.title} 보기`}
      tabIndex={-1}
    >
      <Image
        key={item.slug}
        src={item.thumbnail.src}
        alt=""
        fill
        sizes="(max-width: 560px) 45vw, 25vw"
        loading="eager"
        unoptimized={item.thumbnail.src.startsWith("https://img.youtube.com/")}
      />
    </button>
  );

  return (
    <div className="hero-art">
      <div className={`hero-carousel-stage${works.length === 1 ? " hero-carousel-single" : ""}`} style={{ "--work-ratio": ratio } as CSSProperties}>
      {works.length > 1 && preview(previous, -1)}
      {works.length > 1 && preview(next, 1)}
      <div className="art-frame">
        {slide.previousIndex !== null && (
          <div key={`out-${slide.revision}`} className={`hero-slide-out ${slide.direction === 1 ? "slide-forward" : "slide-back"}`} aria-hidden="true">
            {visual(works[slide.previousIndex], slide.previousIndex)}
          </div>
        )}
        <Link key={`in-${slide.revision}`} className={`hero-work-link${slide.revision ? ` hero-slide-in ${slide.direction === 1 ? "slide-forward" : "slide-back"}` : ""}`} href={`/works/${work.slug}`} aria-label={`${work.title} 작품 보기`}>
          {visual(work, activeIndex)}
        </Link>
        {works.length > 1 && <div className="hero-carousel-controls" aria-label="작품 탐색">
          <button type="button" onClick={() => move(-1)} aria-label="이전 작품">‹</button>
          <button type="button" onClick={() => move(1)} aria-label="다음 작품">›</button>
        </div>}
      </div>
      </div>
      <span className="art-side-note">MOTION / IMAGE / STORY</span>
    </div>
  );
}
