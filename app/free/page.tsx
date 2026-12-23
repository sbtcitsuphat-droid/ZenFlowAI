import type { Metadata } from "next";
import Link from "next/link";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { Navbar } from "../zenflow/components/Navbar";
import { PromptLibrary } from "../zenflow/components/PromptLibrary";
import { SITE_URL } from "../zenflow/content";

export const metadata: Metadata = {
  title: "คลังพรอมต์ป้ายยา ฟรี 50 แบบ · ZenFlowAI",
  description:
    "ฮุกเปิดคลิป สคริปต์ 15 วิ แคปชัน รูปโฆษณา และพรอมต์คลิป AI ฟรี 50 แบบ จาก ZenFlowAI ใส่ข้อมูลสินค้าครั้งเดียวระบบเติมให้ครบอัตโนมัติ",
  alternates: { canonical: `${SITE_URL}/free` },
};

export default function FreePromptsPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />

      <main>
        <PromptLibrary />

        <section className="mx-auto max-w-[1040px] px-5 pb-16 sm:px-6">
          <div className="rounded-3xl border border-[var(--zf-orange-line)] bg-gradient-to-br from-[var(--zf-surface-2)] via-[var(--zf-surface)] to-[var(--zf-bg)] p-8 text-center">
            <h2 className="text-2xl font-extrabold text-[var(--zf-text)] sm:text-3xl">
              อยากให้ระบบสร้างคลิปและโพสต์ให้ครบทั้งลูปอัตโนมัติ?
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-[var(--zf-text-2)]">
              ZenFlowAI ดึงสินค้า Shopee &amp; TikTok Shop คิดบท 10 ค่าย AI สร้างคลิป 10–20 วินาที / รูปโฆษณา
              และโพสต์ลงทุกช่องทางพร้อมตารางเวลา ป้าย AI และลิงก์ขายให้อัตโนมัติ
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#download"
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm zf-glow-btn"
              >
                ดูรายละเอียด ZenFlowAI
              </Link>
              <Link
                href="/#pricing"
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                ดูแพ็กเกจราคา
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--zf-line)] bg-[var(--zf-surface)]/50 py-8">
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--zf-text-3)] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-bold italic text-[var(--zf-silver)]">
              ZenFlow<span className="text-[var(--zf-orange-text)]">AI</span>
            </span>
            <span>· Affiliate Content &amp; Auto-Publishing Studio</span>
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
