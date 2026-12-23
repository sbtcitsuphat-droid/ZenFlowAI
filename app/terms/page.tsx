import type { Metadata } from "next";
import Link from "next/link";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { Navbar } from "../zenflow/components/Navbar";
import { SiteFooter } from "../zenflow/components/SiteFooter";
import { FACEBOOK_PAGE_URL, LINE_SUPPORT_URL, SITE_URL } from "../zenflow/content";

export const metadata: Metadata = {
  title: "ข้อกำหนดการใช้งาน · ZenFlowAI",
  description:
    "ข้อกำหนดและเงื่อนไขการใช้งานซอฟต์แวร์ ZenFlowAI สิทธิ์ License Key 1 เครื่อง การย้ายเครื่อง การทดลองใช้ 3 วัน และการชำระเงิน",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />

      <main className="mx-auto w-full max-w-[880px] flex-1 px-5 py-12 sm:px-6 md:py-16">
        <div className="mb-8">
          <h1 className="zf-h2">
            ข้อกำหนดการใช้งาน
          </h1>
          <p className="mt-2 text-sm text-[var(--zf-text-3)]">อัปเดตล่าสุด ธันวาคม 2569</p>
          <p className="mt-3 text-base text-[var(--zf-text-2)]">
            ซอฟต์แวร์ ZenFlowAI พัฒนาและถือสิทธิ์แต่เพียงผู้เดียวโดย SUPHAT MESOMBUT (ในนาม ZenFlowAI)
          </p>
        </div>

        <div className="space-y-8 text-base leading-relaxed text-[var(--zf-text-2)]">
          <section className="border-t border-[var(--zf-line)] pt-6">
            <h2 className="text-xl font-semibold leading-snug text-[var(--zf-text)]">
              1. สิทธิ์การใช้งานและการทดลองใช้ฟรี 3 วัน
            </h2>
            <p className="mt-2">
              ผู้ใช้ใหม่สามารถทดลองใช้งานซอฟต์แวร์ ZenFlowAI ฟรี 3 วัน (จำกัด 1 สิทธิ์ต่อ 1 อุปกรณ์) เพื่อตรวจสอบความพร้อมของเครื่องและกระบวนการทำงานก่อนตัดสินใจซื้อแพ็กเกจ
              เมื่อซื้อแพ็กเกจ PRO คีย์ 1 ชุดสามารถใช้งานได้กับคอมพิวเตอร์ 1 เครื่องในเวลาเดียวกัน
            </p>
          </section>

          <section className="border-t border-[var(--zf-line)] pt-6">
            <h2 className="text-xl font-semibold leading-snug text-[var(--zf-text)]">
              2. การย้ายเครื่องและอัปเดตเวอร์ชัน
            </h2>
            <p className="mt-2">
              เจ้าของคีย์สามารถกดยกเลิกการผูกเครื่องและย้ายไปใช้บนเครื่องใหม่ได้ด้วยตัวเองสูงสุด{" "}
              <strong className="text-[var(--zf-text)]">2 ครั้ง / 30 วัน</strong> จากภายในโปรแกรม
              แพ็กเกจทุกแบบรวมการอัปเดตซอฟต์แวร์ฟรีตลอดอายุแพ็กเกจ (และตลอดชีพสำหรับแพ็กเกจขายขาด)
            </p>
          </section>

          <section className="border-t border-[var(--zf-line)] pt-6">
            <h2 className="text-xl font-semibold leading-snug text-[var(--zf-text)]">
              3. การชำระเงิน การรับคีย์ และการคืนเงิน
            </h2>
            <p className="mt-2">
              หลังชำระเงินสำเร็จผ่าน Stripe ระบบจะแสดง License Key บนหน้าจอทันทีและส่งสำเนาไปยังอีเมลที่ระบุ
              เนื่องจากผลิตภัณฑ์เป็น License ดิจิทัลที่เปิดให้ทดลองใช้ครบทุกฟีเจอร์ฟรี 3 วันก่อนซื้อแล้ว
              จึงขอสงวนสิทธิ์พิจารณาการคืนเงินเฉพาะกรณีระบบไม่สามารถออกคีย์หรือโปรแกรมใช้งานไม่ได้จากข้อผิดพลาดฝั่งผู้พัฒนา
              และหากมีการคืนเงินหรือโต้แย้งยอด (Dispute) ระบบจะเพิกถอนคีย์หรือยกเลิกวันใช้งานที่เพิ่มเข้าไปโดยอัตโนมัติ
            </p>
          </section>

          <section className="border-t border-[var(--zf-line)] pt-6">
            <h2 className="text-xl font-semibold leading-snug text-[var(--zf-text)]">
              4. ขอบเขตความรับผิดชอบและแพลตฟอร์มภายนอก
            </h2>
            <p className="mt-2">
              ZenFlowAI เป็นเครื่องมือช่วยทำงานอัตโนมัติบนเครื่องของผู้ใช้ และไม่ได้เป็นซอฟต์แวร์อย่างเป็นทางการของ
              Shopee, Meta, Google, TikTok หรือแพลตฟอร์ม AI ภายนอก ผู้ใช้งานมีหน้าที่ปฏิบัติตามกฎชุมชน ข้อกำหนดการใช้งาน และโควตาของแต่ละแพลตฟอร์มด้วยตนเอง
              ห้ามนำซอฟต์แวร์ ซอร์สโค้ด โลโก้ คู่มือ หรือเนื้อหาของ ZenFlowAI ไปดัดแปลง ถอดรหัส ทำซ้ำ แจกจ่าย หรือแชร์คีย์เพื่อจำหน่ายต่อโดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร ทั้งหมดเป็นลิขสิทธิ์ของ ZenFlowAI แต่เพียงผู้เดียว
            </p>
          </section>

          <section className="border-t border-[var(--zf-line)] pt-6">
            <h2 className="text-xl font-semibold leading-snug text-[var(--zf-text)]">5. การติดต่อฝ่ายดูแลลูกค้า</h2>
            <p className="mt-2">
              หากพบปัญหาการใช้งาน ต้องการสอบถามเรื่อง License หรือแจ้งปัญหา กรุณาติดต่อทีมงานทาง{" "}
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
          <Link href="/" className="inline-flex min-h-11 items-center justify-center rounded-xl px-5 text-base font-semibold zf-ghost-btn">
            กลับหน้าแรก
          </Link>
          <Link href="/privacy" className="inline-flex min-h-11 items-center justify-center rounded-xl px-5 text-base font-semibold zf-ghost-btn">
            อ่านนโยบายความเป็นส่วนตัว
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
