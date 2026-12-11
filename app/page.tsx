import Link from "next/link";
import { profile } from "@/data/profile";
import { publishedWorks } from "@/data/works";
import { WorkCard } from "@/components/work-card";

export default function Home() {
  const featured = publishedWorks.filter((work) => work.featured).slice(0, 3);
  return (
    <div className="home-page">
      <section className="hero page-shell">
        <div className="hero-copy"><p className="eyebrow"><span>{profile.role}</span><span>SEOUL · AVAILABLE FOR WORK</span></p><h1>{profile.headline.split("\n")[0]}<br /><span>{profile.headline.split("\n")[1]}</span></h1><p className="hero-description">{profile.introduction}</p><Link className="button-link" href="/works">작업 둘러보기 <span aria-hidden="true">↗</span></Link><div className="hero-capabilities">{profile.capabilities.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div></div>
        <div className="hero-art" aria-label="프레임 안에 겹쳐진 추상적인 장면 이미지" role="img"><div className="art-frame"><div className="art-sun" /><div className="art-horizon" /><div className="art-block art-block-one" /><div className="art-block art-block-two" /><div className="art-orbit" /><span className="art-caption">FIG. 01 — A STUDY OF LIGHT</span></div><span className="art-side-note">MOTION / IMAGE / STORY</span><span className="art-stamp">C<br /><i>®</i></span></div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <b>↓</b></span><span>001 — 003 / SELECTED WORKS</span></div>
      </section>
      {profile.showreel && <section className="showreel page-shell"><div className="section-title"><p className="section-kicker">SHOWREEL 2026</p><span>01:24</span></div><div className="video-frame"><iframe title="쇼릴" src={profile.showreel} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div></section>}
      {featured.length > 0 && <section className="featured-section page-shell"><div className="section-title"><div><p className="section-kicker">A FEW THINGS I’VE MADE</p><h2>대표 작업<span className="heading-period">.</span></h2></div><Link className="text-link" href="/works">모든 작업 보기 <span aria-hidden="true">↗</span></Link></div><div className="work-grid">{featured.map((work, index) => <WorkCard key={work.slug} work={work} index={index} />)}</div></section>}
      <section className="home-cta page-shell"><p>THE NEXT FRAME IS YOURS</p><Link href="/about">함께 이야기를 만들어 볼까요? <span aria-hidden="true">↗</span></Link></section>
    </div>
  );
}
