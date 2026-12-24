import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CursorStars } from "@/components/cursor-stars";
import { SplashScreen } from "@/components/splash-screen";

export const metadata: Metadata = {
  title: { default: "Cut Archive — Visual Portfolio", template: "%s | Cut Archive" },
  description: "영상 편집과 모션 그래픽 작업을 기록하는 포트폴리오",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <SplashScreen />
        <CursorStars />
        <a className="skip-link" href="#main">본문으로 건너뛰기</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
