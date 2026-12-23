import type { Metadata } from "next";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { KeyPortal } from "../zenflow/components/KeyPortal";
import { Navbar } from "../zenflow/components/Navbar";
import { SITE_URL } from "../zenflow/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ตรวจสอบคีย์ & กู้คืน License Key · ZenFlowAI",
  description:
    "ตรวจสอบวันหมดอายุ สิทธิ์ย้ายเครื่อง หรือส่ง License Key ZenFlowAI เข้าอีเมลเดิมของคุณอีกครั้งอัตโนมัติ",
  alternates: { canonical: `${SITE_URL}/key` },
};

export default function KeyPortalPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />

      <main className="flex-1">
        <KeyPortal />
      </main>

      <footer className="border-t border-[var(--zf-line)] bg-[var(--zf-surface)]/50 py-8">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--zf-text-3)] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-bold italic text-[var(--zf-silver)]">
              ZenFlow<span className="text-[var(--zf-orange-text)]">AI</span>
            </span>
            <span>· ระบบตรวจสอบและกู้คืน License Key</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--zf-text)]">
              นโยบายความเป็นส่วนตัว
            </Link>
            <Link href="/terms" className="hover:text-[var(--zf-text)]">
              ข้อกำหนดการใช้งาน
            </Link>
            <span>© {new Date().getFullYear()} ZenFlowAI. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
