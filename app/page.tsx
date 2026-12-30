import Link from "next/link";
import { profile } from "@/data/profile";
import { publishedWorks } from "@/data/works";
import { WorkCard } from "@/components/work-card";
import { HeroWorksCarousel } from "@/components/hero-works-carousel";
import { AboutContent } from "@/components/about-content";

export default function Home() {
  const posters = publishedWorks.filter((work) => work.category === "poster");
  const featuredVideos = publishedWorks
    .filter((work) => work.category === "video" && work.featured)
    .slice(0, 3);
  return (
    <div className="home-page">
      <section className="hero page-shell">
        <div className="hero-copy">
          <p className="eyebrow">
            <span>{profile.role}</span>
            <span>대구 그린컴퓨터아트학원</span>
          </p>
          <h1>
            {profile.headline.split("\n")[0]}
            <br />
            <span>{profile.headline.split("\n")[1]}</span>
          </h1>
          <p className="hero-description">{profile.introduction}</p>
          <Link className="button-link" href="/works">
            작업 둘러보기 <span aria-hidden="true">↗</span>
          </Link>
          <div className="hero-capabilities">
            {profile.capabilities.slice(0, 3).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <HeroWorksCarousel works={posters} />
        <div className="hero-bottom">
          <span>
            작업을 확인하세요 <b>↓</b>
          </span>
          <span>POSTER WORKS / {String(posters.length).padStart(3, "0")}</span>
        </div>
      </section>
      {profile.showreel && (
        <section className="showreel page-shell">
          <div className="section-title">
            <p className="section-kicker">SHOWREEL 2026</p>
            <span>01:24</span>
          </div>
          <div className="video-frame">
            <iframe
              title="쇼릴"
              src={profile.showreel}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}
      {featuredVideos.length > 0 && (
        <section className="featured-section page-shell">
          <div className="section-title">
            <div>
              <p className="section-kicker">SELECTED VIDEO WORKS</p>
              <h2>
                영상 작업<span className="heading-period">.</span>
              </h2>
            </div>
            <Link className="text-link" href="/works">
              모든 작업 보기 <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="work-grid">
            {featuredVideos.map((work, index) => (
              <WorkCard key={work.slug} work={work} index={index} />
            ))}
          </div>
        </section>
      )}
      <section id="about" className="home-about">
        <AboutContent />
      </section>
      <section className="home-cta page-shell">
        <p>THE NEXT FRAME IS YOURS</p>
        <Link href="/about">
          <span className="home-cta-text">함께 이야기를 만들어 볼까요?</span> <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
