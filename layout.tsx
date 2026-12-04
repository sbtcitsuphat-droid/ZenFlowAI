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
  title: "ZenFlowAI by TEPYLIX — ทำคลิปป้ายยา Shopee และโพสต์ให้อัตโนมัติ",
  description:
    "ZenFlowAI โดย TEPYLIX ช่วยดึงสินค้าจาก Shopee Affiliate ให้ AI เขียนบท ทำคลิปแนวตั้ง 15 วินาที หรือรูปโฆษณา พร้อมแคปชันไทยและโพสต์หลายช่องทางอัตโนมัติ ทดลองใช้ฟรี 3 วัน",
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
