import type { Metadata } from "next";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { KeyPortal } from "../zenflow/components/KeyPortal";
import { Navbar } from "../zenflow/components/Navbar";
import { SiteFooter } from "../zenflow/components/SiteFooter";
import { SITE_URL } from "../zenflow/content";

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

      <SiteFooter />
    </div>
  );
}
