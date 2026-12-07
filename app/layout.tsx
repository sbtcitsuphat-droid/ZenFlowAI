import type { Metadata } from "next";
import { Anuphan, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HashScroll } from "./zenflow/components/HashScroll";
import { SourceGuard } from "./zenflow/components/SourceGuard";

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
  title: "ZenFlowAI v1.7.34 by TEPYLIX — ทำคอนเทนต์ Affiliate และโพสต์อัตโนมัติ",
  description:
    "ZenFlowAI v1.7.34 โดย TEPYLIX ช่วยเลือกสินค้า Shopee & TikTok Shop ให้ AI เขียนบท สร้างคลิป 15 วินาที หรือรูปโฆษณา แล้วโพสต์พร้อมลิงก์ Affiliate และป้าย AI ลง Facebook, TikTok, Instagram, YouTube Shorts, Threads และ Shopee Video ทดลองใช้ฟรี 3 วัน",
  icons: {
    icon: "/zenflow-logo.jpg",
    apple: "/zenflow-logo.jpg",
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
      </body>
    </html>
  );
}
