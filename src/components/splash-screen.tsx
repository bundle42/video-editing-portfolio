import { profile } from "@/data/profile";

export function SplashScreen() {
  return (
    <div className="site-splash" aria-hidden="true">
      <div className="splash-content">
        <span className="splash-mark">C.</span>
        <span className="splash-name">{profile.studio}</span>
        <span className="splash-subtitle">VISUAL PORTFOLIO</span>
        <span className="splash-line" />
      </div>
    </div>
  );
}
