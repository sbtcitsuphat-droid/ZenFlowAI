import type { Metadata } from "next";
import Link from "next/link";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { Navbar } from "../zenflow/components/Navbar";
import { SiteFooter } from "../zenflow/components/SiteFooter";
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

        <section className="zf-band">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="zf-h2">ให้โปรแกรมทำคลิปและโพสต์แทนได้</h2>
              <p className="zf-lead">ดึงสินค้า คิดบท ทำคลิปหรือรูปโฆษณา แล้วโพสต์ตามตารางพร้อมลิงก์ขาย</p>
            </div>
            <Link href="/#download" className="zf-btn zf-glow-btn shrink-0">
              ทดลองฟรี 3 วัน
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
