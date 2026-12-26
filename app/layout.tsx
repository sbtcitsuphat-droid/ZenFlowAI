import type { Metadata, Viewport } from "next";
import { Anuphan, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./season/season.css";
import { HashScroll } from "./zenflow/components/HashScroll";
import { SiteAnalytics } from "./zenflow/components/SiteAnalytics";
import { SourceGuard } from "./zenflow/components/SourceGuard";
import { SupportMenu } from "./zenflow/components/SupportMenu";
import { assetUrl, CHRISTMAS_THEME_ENABLED, SITE_URL } from "./zenflow/content";
import { SEASON_INIT_SCRIPT, THEME_COLORS, THEME_INIT_SCRIPT } from "./zenflow/theme";

const anuphan = Anuphan({
  variable: "--font-anuphan",
  subsets: ["thai", "latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: "ZenFlowAI — ทำคอนเทนต์ Affiliate และโพสต์ให้อัตโนมัติ",
  description:
    "ZenFlowAI ช่วยเลือกสินค้า Shopee & TikTok Shop ให้ AI เขียนบท สร้างคลิป 10–30 วินาที หรือรูปโฆษณา พร้อมตารางโพสต์รายวัน ตอบคอมเมนต์ AI และรายงานยอดขาย ลง Facebook, TikTok, Instagram, YouTube Shorts, Threads และ Shopee Video ทดลองใช้ฟรี 3 วัน",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: `${SITE_URL}/`,
    siteName: "ZenFlowAI",
    title: "ZenFlowAI — ทำคอนเทนต์ Affiliate และโพสต์ให้อัตโนมัติ",
    description:
      "ดึงสินค้า Shopee & TikTok Shop ให้ AI เขียนบท สร้างคลิป Reels 10–30 วิ และรูปโฆษณา 9:16 พร้อมตารางโพสต์รายวัน 6 ช่องทาง ทดลองใช้ฟรี 3 วันบน Windows 10/11",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "ZenFlowAI — Affiliate Content & Auto-Publishing Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenFlowAI — ทำคอนเทนต์ Affiliate และโพสต์ให้อัตโนมัติ",
    description:
      "สร้างคลิป Reels 10–30 วิ รูปโฆษณา 9:16 และโพสต์ Affiliate 6 ช่องทางอัตโนมัติ ทดลองใช้ฟรี 3 วัน",
    images: [`${SITE_URL}/og-image.png`],
  },
  icons: {
    icon: assetUrl("/zenflow-logo.jpg"),
    apple: assetUrl("/zenflow-logo.jpg"),
  },
};

export const viewport: Viewport = { themeColor: THEME_COLORS.dark };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="th"
      data-season={CHRISTMAS_THEME_ENABLED ? "christmas" : undefined}
      suppressHydrationWarning
      className={`${anuphan.variable} ${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: CHRISTMAS_THEME_ENABLED ? THEME_INIT_SCRIPT + SEASON_INIT_SCRIPT : THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--zf-bg)] text-[var(--zf-text)]"
      >
        <HashScroll />
        <SourceGuard />
        {children}
        <SupportMenu placement="floating" />
        <SiteAnalytics />
      </body>
    </html>
  );
}
