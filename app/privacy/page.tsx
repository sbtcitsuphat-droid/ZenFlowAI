import type { Metadata } from "next";
import Link from "next/link";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { Navbar } from "../zenflow/components/Navbar";
import { FACEBOOK_PAGE_URL, LINE_SUPPORT_URL, SITE_URL } from "../zenflow/content";

export const metadata: Metadata = {
  title: "นโยบายความเป็นส่วนตัว · ZenFlowAI",
  description:
    "นโยบายความเป็นส่วนตัวของเว็บไซต์และโปรแกรมเดสก์ท็อป ZenFlowAI การจัดเก็บข้อมูลบนเครื่องผู้ใช้ ระบบ License และการชำระเงินผ่าน Stripe",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />

      <main className="mx-auto w-full max-w-[880px] flex-1 px-5 py-12 sm:px-6 md:py-16">
        <div className="mb-8">
          <span className="inline-flex items-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-1 text-xs font-semibold text-[var(--zf-orange-text)]">
            PRIVACY POLICY · อัปเดตล่าสุด ธันวาคม 2569
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
            นโยบายความเป็นส่วนตัว
          </h1>
          <p className="mt-2 text-sm text-[var(--zf-text-2)]">
            ผลิตภัณฑ์และบริการทั้งหมดของ ZenFlowAI เป็นลิขสิทธิ์และดูแลโดย SUPHAT MESOMBUT (ในนาม ZenFlowAI) แต่เพียงผู้เดียว
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[var(--zf-text-2)]">
          <section className="zf-rim-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--zf-text)]">
              1. ข้อมูลที่จัดเก็บบนเครื่องของผู้ใช้งาน (Local-First)
            </h2>
            <p className="mt-2">
              โปรแกรม ZenFlowAI บน Windows ทำงานแบบติดตั้งในเครื่องของผู้ใช้เป็นหลัก ข้อมูลบัญชีโซเชียล โปรไฟล์เบราว์เซอร์
              API Key ของผู้ให้บริการ AI ไฟล์วิดีโอ/รูปภาพ และรายการงานทั้งหมดจะถูกจัดเก็บในเครื่องของผู้ใช้เท่านั้น
              ระบบของ ZenFlowAI ไม่มีการดึงรหัสผ่านหรือ Token โซเชียลมีเดียของผู้ใช้มาเก็บไว้บนเซิร์ฟเวอร์กลาง
            </p>
          </section>

          <section className="zf-rim-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--zf-text)]">
              2. ข้อมูลสำหรับระบบ License และความปลอดภัย
            </h2>
            <p className="mt-2">
              เมื่อผู้ใช้เปิดใช้งานรุ่นทดลองใช้ 3 วัน หรือเปิดใช้งานคีย์ PRO ระบบจะส่งเฉพาะข้อมูลที่จำเป็นต่อการตรวจสอบสิทธิ์และป้องกันการใช้งานซ้ำซ้อน
              ได้แก่ รหัสอุปกรณ์ (Device ID / Hardware Hash), เวอร์ชันโปรแกรม และสถานะสิทธิ์ของคีย์นั้น ๆ
              โดยไม่มีการอ่านไฟล์ส่วนตัวนอกโฟลเดอร์งานของโปรแกรม
            </p>
          </section>

          <section className="zf-rim-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--zf-text)]">
              3. ข้อมูลการชำระเงินผ่าน Stripe
            </h2>
            <p className="mt-2">
              การชำระเงินผ่าน PromptPay, บัตรเครดิต/เดบิต หรือ Apple Pay ดำเนินการผ่านระบบของ{" "}
              <strong className="text-[var(--zf-text)]">Stripe</strong> โดยตรง เว็บไซต์ ZenFlowAI ไม่มีการจัดเก็บหมายเลขบัตร
              CVV หรือข้อมูลบัญชีธนาคารของผู้ซื้อไว้เอง ระบบจะรับเฉพาะสถานะการชำระเงิน อีเมลที่ใช้รับใบเสร็จ/คีย์ และรหัสคำสั่งซื้อเพื่อออก License Key ให้อัตโนมัติ
            </p>
          </section>

          <section className="zf-rim-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--zf-text)]">
              4. การใช้งานเว็บไซต์และ Local Storage
            </h2>
            <p className="mt-2">
              หน้าเว็บ ZenFlowAI เป็นเว็บสถิต (Static Website) ที่ไม่ใช้คุกกี้ติดตามโฆษณาข้ามเว็บไซต์
              เฉพาะหน้า{" "}
              <Link href="/free" className="text-[var(--zf-orange-text)] underline">
                คลังพรอมต์ฟรี
              </Link>{" "}
              มีการใช้ <code className="rounded bg-[var(--zf-ink)]/10 px-1.5 py-0.5 text-xs">localStorage</code> บนเบราว์เซอร์ของคุณเองเพื่อจำชื่อสินค้าและรายละเอียดที่คุณกรอกไว้ชั่วคราวเท่านั้น
            </p>
          </section>

          <section className="zf-rim-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--zf-text)]">5. ช่องทางติดต่อและขอข้อมูล</h2>
            <p className="mt-2">
              หากมีคำถามเกี่ยวกับข้อมูลส่วนตัว ใบเสร็จ หรือการลบข้อมูลคำสั่งซื้อ สามารถติดต่อทีมงานได้ทาง{" "}
              <a
                href={LINE_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--zf-orange-text)] underline"
              >
                LINE Official @845lmspf
              </a>
              ,{" "}
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--zf-orange-text)] underline"
              >
                เพจ Facebook ทางการ
              </a>{" "}
              หรืออีเมล{" "}
              <span className="font-mono text-[var(--zf-text)]">corporation.sbtc@gmail.com</span>
            </p>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex h-10 items-center justify-center rounded-xl px-5 text-xs font-bold zf-ghost-btn">
            ← กลับหน้าแรก
          </Link>
          <Link href="/terms" className="inline-flex h-10 items-center justify-center rounded-xl px-5 text-xs font-bold zf-ghost-btn">
            อ่านข้อกำหนดการใช้งาน →
          </Link>
        </div>
      </main>

      <footer className="border-t border-[var(--zf-line)] bg-[var(--zf-surface)]/50 py-8">
        <div className="mx-auto flex max-w-[880px] flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--zf-text-3)] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-bold italic text-[var(--zf-silver)]">
              ZenFlow<span className="text-[var(--zf-orange-text)]">AI</span>
            </span>
            <span>· นโยบายความเป็นส่วนตัว</span>
          </div>
          <p>© {new Date().getFullYear()} ZenFlowAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
