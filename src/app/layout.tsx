import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "언아더데이 맵",
  applicationName: "언아더데이 맵",
  description: "ANOTHERDAY PHOTO&FILM — 전국 예식장의 주차·홀 시간표·촬영 규정을 지도에서 확인하고 함께 채워가요.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 언아더데이 홈페이지와 같은 본문 글꼴 (Pretendard) */}
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        {/* 같은 탭에서 다시 들어오면 로고 화면을 처음부터 숨긴다 (깜빡임 방지) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("wm_splash_v1")==="1")document.documentElement.classList.add("no-splash")}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
