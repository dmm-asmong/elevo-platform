import type { Metadata } from "next";
import { Noto_Sans_KR, Space_Mono, Syne } from "next/font/google";
import "./globals.css";
import SideNav from "@/components/layout/SideNav";
import MobileQuickNav from "@/components/layout/MobileQuickNav";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://elevo-platform.vercel.app";
const title = "애즈몽 ELEVO · 초보자가 포기하지 않는 AI 수업";
const description =
  "강사와 선생님이 바로 복사해 쓰는 AI 자료실, 대표강의와 강의 문의를 한곳에서 확인하세요.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "애즈몽 ELEVO",
    title,
    description,
    images: [
      {
        url: "/images/hero.png",
        alt: "애즈몽 ELEVO AI 수업",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} ${syne.variable} ${spaceMono.variable}`}>
      <body className="min-h-screen flex">
        <SideNav />
        <main className="min-h-screen flex-1 pb-24 lg:pb-0">{children}</main>
        <MobileQuickNav />
      </body>
    </html>
  );
}
