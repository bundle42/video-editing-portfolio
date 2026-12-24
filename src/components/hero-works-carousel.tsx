"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Work } from "@/data/works";

export function HeroWorksCarousel({ works }: { works: Work[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (works.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % works.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [works.length]);

  if (works.length === 0) return null;
  const work = works[activeIndex];
  const previous = works[(activeIndex - 1 + works.length) % works.length];
  const next = works[(activeIndex + 1) % works.length];
  const move = (direction: -1 | 1) =>
    setActiveIndex((current) => (current + direction + works.length) % works.length);

  const preview = (item: Work, direction: -1 | 1) => (
    <button
      type="button"
      className={`hero-preview ${direction === -1 ? "hero-preview-left" : "hero-preview-right"}`}
      onClick={() => move(direction)}
      aria-label={`${direction === -1 ? "이전" : "다음"} 작품 ${item.title} 보기`}
      tabIndex={-1}
    >
      <Image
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
      <div className={`hero-carousel-stage${works.length === 1 ? " hero-carousel-single" : ""}`}>
      {works.length > 1 && preview(previous, -1)}
      {works.length > 1 && preview(next, 1)}
      <div className="art-frame">
        <Link className="hero-work-link" href={`/works/${work.slug}`} aria-label={`${work.title} 작품 보기`}>
          <Image
            key={work.slug}
            className={`hero-work-image${work.category === "poster" ? " hero-work-poster" : ""}`}
            src={work.thumbnail.src}
            alt={work.thumbnail.alt}
            fill
            sizes="(max-width: 760px) 85vw, 40vw"
            loading="eager"
            unoptimized={work.thumbnail.src.startsWith("https://img.youtube.com/")}
          />
          <span className="hero-work-shade" />
          <span className="hero-work-caption">
            <span>{work.category.toUpperCase()} · {String(activeIndex + 1).padStart(2, "0")}/{String(works.length).padStart(2, "0")}</span>
            <strong>{work.title}</strong>
            <span>{work.summary}</span>
          </span>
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
