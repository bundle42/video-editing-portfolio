import Link from "next/link";
import { AboutPortrait } from "@/components/about-portrait";
import { EmailCopy } from "@/components/email-copy";
import { profile } from "@/data/profile";

export function AboutContent() {
  return (
    <div className="page-shell about-page">
      <div className="eyebrow">
        <span>A LITTLE ABOUT ME</span>
        <span>DAEGU, KR</span>
      </div>
      <div className="about-intro">
        <div className="about-intro-text">
          <p className="section-kicker">반갑습니다, {profile.name}입니다.</p>
          <p className="about-lead">{profile.introduction}</p>
        </div>
        <AboutPortrait />
      </div>
      <div className="about-columns">
        <section>
          <p className="section-kicker">WHAT I DO</p>
          <h2>강점</h2>
          <ul className="capability-list">
            {profile.capabilities.map((item, index) => (
              <li key={item}>
                <span>0{index + 1}</span>
                {item}
                <span aria-hidden="true">↗</span>
              </li>
            ))}
          </ul>
          <div className="about-experience">
            <p className="section-kicker">EXPERIENCE</p>
            <h2>경험</h2>
            <div className="education-list">
              {profile.education.map((item) => (
                <div key={item.name}>
                  <span>{item.period}</span>
                  <p>
                    {item.name}
                    <small>{item.detail}</small>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section>
          <p className="section-kicker">TOOLS</p>
          <h2>사용 도구</h2>
          {profile.toolGroups.map((group) => (
            <div className="tool-group" key={group.name}>
              <h3>{group.name}</h3>
              <div className="tool-list">
                {group.tools.map((tool) => (
                  <span className="tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
          {profile.resume && (
            <a className="resume-link" href={profile.resume} download>
              이력서 내려받기 (PDF) ↗
            </a>
          )}
        </section>
      </div>
      <section className="contact-panel">
        <div>
          <p className="section-kicker">LET&apos;S WORK TOGETHER</p>
          <h2>
            <a href={`mailto:${profile.email}`}>영상 제작 및 제품 홍보 문의</a>
          </h2>
        </div>
        <div>
          <a href={`mailto:${profile.email}`} className="contact-email">
            {profile.email} ↗
          </a>
          <EmailCopy email={profile.email} />
        </div>
      </section>
      <Link href="/works" className="text-link">
        작업 아카이브 보기 ↗
      </Link>
    </div>
  );
}
