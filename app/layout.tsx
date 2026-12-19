import type { Metadata } from "next";
import { Anuphan, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FloatingSupport } from "./zenflow/components/FloatingSupport";
import { HashScroll } from "./zenflow/components/HashScroll";
import { SourceGuard } from "./zenflow/components/SourceGuard";
import { assetUrl, SITE_URL } from "./zenflow/content";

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
  title: "ZenFlowAI by TEPYLIX — ทำคอนเทนต์ Affiliate และโพสต์ให้อัตโนมัติ",
  description:
    "ZenFlowAI โดย TEPYLIX ช่วยเลือกสินค้า Shopee & TikTok Shop ให้ AI เขียนบท สร้างคลิป 10–20 วินาที หรือรูปโฆษณา พร้อมตารางโพสต์รายวัน รายงานยอดขาย และป้าย AI ลง Facebook, TikTok, Instagram, YouTube Shorts, Threads และ Shopee Video ทดลองใช้ฟรี 3 วัน",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: `${SITE_URL}/`,
    siteName: "ZenFlowAI by TEPYLIX",
    title: "ZenFlowAI by TEPYLIX — ทำคอนเทนต์ Affiliate และโพสต์ให้อัตโนมัติ",
    description:
      "ดึงสินค้า Shopee & TikTok Shop ให้ AI เขียนบท สร้างคลิป Reels 10–20 วิ และรูปโฆษณา 9:16 พร้อมตารางโพสต์รายวัน 6 แพลตฟอร์ม ทดลองใช้ฟรี 3 วันบน Windows 10/11",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "ZenFlowAI by TEPYLIX — Affiliate Content & Auto-Publishing Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenFlowAI by TEPYLIX — ทำคอนเทนต์ Affiliate และโพสต์ให้อัตโนมัติ",
    description:
      "สร้างคลิป Reels 10–20 วิ รูปโฆษณา 9:16 และโพสต์ Affiliate 6 ช่องทางอัตโนมัติ ทดลองใช้ฟรี 3 วัน",
    images: [`${SITE_URL}/og-image.png`],
  },
  icons: {
    icon: assetUrl("/zenflow-logo.jpg"),
    apple: assetUrl("/zenflow-logo.jpg"),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="th"
      suppressHydrationWarning
      className={`${anuphan.variable} ${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--zf-bg)] text-[var(--zf-text)]"
      >
        <HashScroll />
        <SourceGuard />
        {children}
        <FloatingSupport />
      </body>
    </html>
  );
}
