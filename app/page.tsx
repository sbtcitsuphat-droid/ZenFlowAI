import Image from "next/image";
import Link from "next/link";
import { CSSProperties } from "react";
import { AiQuotaSection } from "./zenflow/components/AiQuotaSection";
import { AndroidDownloadButton } from "./zenflow/components/AndroidDownloadButton";
import { DownloadButton } from "./zenflow/components/DownloadButton";
import { FaqAccordion } from "./zenflow/components/FaqAccordion";
import { FlashBanner } from "./zenflow/components/FlashBanner";
import { GuideTabs } from "./zenflow/components/GuideTabs";
import { HeroSection } from "./zenflow/components/HeroSection";
import { Navbar } from "./zenflow/components/Navbar";
import { PricingSection } from "./zenflow/components/PricingSection";
import { PromoPopup } from "./zenflow/components/PromoPopup";
import { Reveal, RevealGroup, RevealItem } from "./zenflow/components/Reveal";
import { SampleGallery } from "./zenflow/components/SampleGallery";
import { StudioShowcase } from "./zenflow/components/StudioShowcase";
import { TutorialSection } from "./zenflow/components/TutorialSection";
import {
  ANDROID_APK_SIZE,
  ANDROID_SHA256,
  ANDROID_VERSION,
  assetUrl,
  DOWNLOAD_URL,
  FACEBOOK_PAGE_URL,
  FEATURE_SPECS,
  INSTALLER_VERSION,
  LINE_SUPPORT_URL,
  PLATFORM_SPECS,
} from "./zenflow/content";

const SYSTEM_REQUIREMENTS = [
  {
    platform: "ความต้องการของเครื่อง (Windows 10 / 11)",
    specs: [
      { label: "ระบบปฏิบัติการ", value: "Windows 10 หรือ Windows 11" },
      { label: "เบราว์เซอร์", value: "Google Chrome หรือ Microsoft Edge" },
      { label: "พื้นที่ว่างแนะนำ", value: "5 GB ขึ้นไปสำหรับเก็บไฟล์วิดีโอ" },
      { label: "อินเทอร์เน็ต", value: "อินเทอร์เน็ตที่เสถียร" },
      { label: "ความปลอดภัย", value: "ข้อมูลบัญชี คีย์ และงานทั้งหมดเก็บในเครื่องของคุณเท่านั้น" },
    ],
  },
  {
    platform: "บัญชีและอุปกรณ์เสริม",
    specs: [
      { label: "บัญชีสร้างคลิป/รูป", value: "Google (Google Flow) หรือ Meta AI · ChatGPT" },
      { label: "AI คิดบท", value: "Gemini (แนะนำ · มีโควตาฟรี) หรือค่ายอื่น ๆ รวม 10 ค่าย" },
      { label: "บัญชีร้านค้า", value: "Shopee Affiliate และ TikTok Shop (โชว์เคส)" },
      { label: "มือถือ Android", value: "เฉพาะเวลาต้องการโพสต์ Shopee Video ผ่านมือถือ" },
      { label: "สิทธิ์การใช้งาน", value: "1 คีย์ต่อ 1 เครื่อง · ย้ายเครื่องเองได้ 2 ครั้ง / 30 วัน" },
    ],
  },
];

const FREE_PROMPT_CATEGORIES = [
  {
    id: "hook",
    title: "ฮุกเปิดคลิป 8 แบบ",
    description: "เปิดด้วยปัญหา ราคา Before/After ตั้งคำถาม POV และข้อความขึ้นจอ 3 วิแรก",
    iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    id: "script",
    title: "สคริปต์ 15 วิ 7 แบบ",
    description: "บทพากย์ไทยพร้อมโครงสร้างปัญหา→ทางแก้ แบบไม่โชว์หน้า ทดสอบ A/B และพากย์เสียง AI",
    iconPath: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    id: "caption",
    title: "แคปชัน & แฮชแท็ก 6 แบบ",
    description: "แคปชัน Facebook Reels, TikTok สั้น คอมเมนต์ปักลิงก์ ตอบลูกค้า และชุดแฮชแท็ก 30 อัน",
    iconPath: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
  },
  {
    id: "image",
    title: "พรอมต์รูปโฆษณา 10 แบบ",
    description: "ภาพสินค้าแนวตั้ง 9:16 ในครัวจริง พื้นขาว E-commerce ปกมีพาดหัว และเทียบขนาดมือ",
    iconPath: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    id: "video",
    title: "พรอมต์คลิป AI 8 แบบ",
    description: "คำสั่งสร้างวิดีโอ 9:16 สำหรับ Google Flow / Veo หมุนโชว์ 360° เปิดกล่อง และต่อ 2 ช็อต",
    iconPath: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
  },
  {
    id: "plan",
    title: "คัดสินค้า & วางแผน 11 แบบ",
    description: "ประเมินสินค้าน่าทำ มุมขาย 10 มุม แผนโพสต์ 7 วัน คำนวณเป้ารายได้ และเช็กคำโฆษณา",
    iconPath: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
];

export default function ZenFlowHomePage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />
      <PromoPopup />

      <main>
        <HeroSection />

        <StudioShowcase />

        <SampleGallery />

        {/* Features Section */}
        <section id="features" className="scroll-mt-24 border-y border-[var(--zf-line)] bg-[var(--zf-surface)]/45">
          <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Reveal index={0}>
                <h2 className="text-3xl font-bold tracking-tight text-[var(--zf-text)] sm:text-4xl">
                  ความสามารถครบวงจรของ ZenFlowAI
                </h2>
              </Reveal>
              <Reveal index={1}>
                <p className="mt-3 text-base text-[var(--zf-text-2)]">
                  ออกแบบมาเพื่อลดงานซ้ำและเพิ่มเสถียรภาพระดับโปรดักชัน ตั้งแต่คัดสินค้าจนถึงติดตามผล
                </p>
              </Reveal>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {FEATURE_SPECS.map((feature, idx) => (
                <Reveal key={feature.id} index={idx % 3} staggerMs={120} className="h-full">
                  <article className="zf-rim-card h-full rounded-2xl p-6">
                    <span className="inline-block rounded-md border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--zf-orange-hi)]">
                      {feature.badge}
                    </span>
                    <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--zf-text)]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--zf-text-2)]">
                      {feature.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Platforms Section */}
        <section id="platforms" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Reveal index={0}>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
                โพสต์ได้ที่ไหนบ้าง
              </h2>
            </Reveal>
            <Reveal index={1}>
              <p className="mt-3 text-base text-[var(--zf-text-2)]">
                บอกตรง ๆ ว่าแต่ละแพลตฟอร์มโพสต์และผูกสินค้าอย่างไร เพื่อให้เลือกใช้ได้ถูก
              </p>
            </Reveal>
          </div>

          <RevealGroup staggerMs={120}>
            <RevealItem index={0}>
              <div className="overflow-x-auto rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)]">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--zf-line)] text-xs text-[var(--zf-text-3)]">
                      <th className="px-6 py-4 font-medium">แพลตฟอร์ม</th>
                      <th className="px-6 py-4 font-medium">วิธีโพสต์</th>
                      <th className="px-6 py-4 font-medium">ปักลิงก์ / ผูกสินค้า</th>
                      <th className="px-6 py-4 font-medium">ระบบควบคุม &amp; กันสแปม</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--zf-line)]">
                    {PLATFORM_SPECS.map((platform, idx) => (
                      <tr
                        key={platform.id}
                        style={{ "--i": idx + 1 } as CSSProperties}
                        className="zf-reveal-row hover:bg-[var(--zf-surface-2)]/60"
                      >
                        <td className="px-6 py-4 font-bold text-[var(--zf-text)] whitespace-nowrap">
                          {platform.name}
                        </td>
                        <td className="px-6 py-4 font-semibold text-[var(--zf-ok)]">
                          {platform.publishMethod}
                        </td>
                        <td className="px-6 py-4 font-semibold text-[var(--zf-ok)]">
                          {platform.productLink}
                        </td>
                        <td className="px-6 py-4 font-medium text-[var(--zf-silver)]">
                          {platform.safetyControl}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </RevealItem>
          </RevealGroup>

          <Reveal index={0}>
            <div className="mt-5 space-y-2 text-xs leading-relaxed text-[var(--zf-text-3)]">
              <p>
                Facebook Page โพสต์ได้ทั้งคลิป Reels และรูปภาพ พร้อมติดป้าย “สร้างโดย AI” โดยไม่แก้ไขรูปต้นฉบับ
                และวางลิงก์ขายสินค้าในคอมเมนต์แรกให้อัตโนมัติครบทุกช่องทาง
              </p>
              <p>
                Shopee Video ส่งเข้ามือถือ Android ได้ทั้งผ่านสาย USB และ Wi-Fi ส่วน TikTok Studio ตั้งค่าให้เห็นเฉพาะฉันไว้เช็กคลิปและตะกร้าก่อนปล่อยจริงได้
              </p>
            </div>
          </Reveal>
        </section>

        {/* Free Prompt Library 3x2 Grid */}
        <section className="border-t border-[var(--zf-line)] bg-[var(--zf-bg)]">
          <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Reveal index={0}>
                <h2 className="text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
                  คลังพรอมต์ป้ายยา ฟรี 50 แบบ
                </h2>
              </Reveal>
              <Reveal index={1}>
                <p className="mt-3 text-base text-[var(--zf-text-2)]">
                  ใส่ข้อมูลสินค้าครั้งเดียว ระบบเติมลงทุกพรอมต์ให้อัตโนมัติ เลือกหมวดที่ต้องการแล้วก๊อปไปใช้ได้ทันที
                </p>
              </Reveal>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {FREE_PROMPT_CATEGORIES.map((categoryCard, idx) => (
                <Reveal key={categoryCard.id} index={idx % 3} staggerMs={120} className="h-full">
                  <Link
                    href={`/free?cat=${categoryCard.id}`}
                    className="zf-rim-card group flex h-full flex-col rounded-2xl p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-hi)] transition-colors group-hover:bg-[var(--zf-orange)] group-hover:text-[#09090b]">
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d={categoryCard.iconPath}
                        />
                      </svg>
                    </div>
                    <h3 className="mt-5 flex items-center justify-between gap-2 text-lg font-bold text-[var(--zf-text)]">
                      <span>{categoryCard.title}</span>
                      <span
                        aria-hidden="true"
                        className="zf-arrow-nudge text-sm text-[var(--zf-text-3)] group-hover:text-[var(--zf-orange-hi)]"
                      >
                        →
                      </span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--zf-text-2)]">
                      {categoryCard.description}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>

            <Reveal index={0}>
              <div className="mt-10 text-center">
                <Link
                  href="/free"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm zf-glow-btn"
                >
                  <span>เปิดคลังพรอมต์ฟรีทั้งหมด 50 แบบ</span>
                  <span aria-hidden="true" className="zf-arrow-nudge">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <PricingSection />

        <div className="border-t border-[var(--zf-line)] bg-[var(--zf-bg)]">
          <TutorialSection />
        </div>

        <div className="border-y border-[var(--zf-line)] bg-[var(--zf-surface)]/45">
          <GuideTabs />
        </div>

        {/* System Requirements Section */}
        <section id="requirements" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 pt-16 sm:px-6 md:pt-24">
          <div className="mb-10 max-w-2xl">
            <Reveal index={0}>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
                เครื่องที่ใช้ได้
              </h2>
            </Reveal>
            <Reveal index={1}>
              <p className="mt-3 text-base leading-relaxed text-[var(--zf-text-2)]">
                ไม่แน่ใจว่าเครื่องที่ใช้รองรับไหม{" "}
                <a
                  href={DOWNLOAD_URL}
                  download
                  rel="noopener noreferrer"
                  className="text-[var(--zf-text)] underline underline-offset-4 hover:text-[var(--zf-orange-hi)]"
                >
                  ดาวน์โหลด ZenFlowAI
                </a>{" "}
                เพื่อทดสอบใช้งาน หรือส่งรูปสเปกเครื่องมาทางไลน์ ทีมงานเช็กให้ฟรีก่อนซื้อ
              </p>
            </Reveal>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {SYSTEM_REQUIREMENTS.map((group, idx) => (
              <Reveal key={group.platform} index={idx} staggerMs={130} className="h-full">
                <article className="zf-rim-card h-full rounded-2xl p-6 sm:p-7">
                  <h3 className="text-lg font-bold text-[var(--zf-text)]">{group.platform}</h3>
                  <dl className="mt-5 space-y-3.5 text-sm">
                    {group.specs.map((row) => (
                      <div key={row.label} className="grid grid-cols-12 gap-3">
                        <dt className="col-span-4 text-[var(--zf-text-3)]">{row.label}</dt>
                        <dd className="col-span-8 font-medium text-[var(--zf-text)]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <AiQuotaSection />

        <FaqAccordion />

        {/* Download & ZenFlowAI Trust Section */}
        <section id="download" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 pb-20 sm:px-6">
          <RevealGroup staggerMs={105}>
            <div className="relative overflow-hidden rounded-3xl border border-[var(--zf-orange-line)] bg-gradient-to-br from-[var(--zf-surface-2)] via-[var(--zf-surface)] to-[var(--zf-bg)] p-8 sm:p-12">
              <div className="mx-auto max-w-2xl text-center">
                <RevealItem index={0}>
                  <div className="mb-5 flex flex-col items-center gap-3">
                    <div className="zf-float-slow h-16 w-16 overflow-hidden rounded-2xl border border-[var(--zf-orange-line)] shadow-[0_0_24px_rgba(255,107,0,0.3)]">
                      <Image
                        src={assetUrl("/zenflow-logo.jpg")}
                        alt="ZenFlowAI"
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="zf-pill-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold">
                      <span className="text-[var(--zf-silver)]">ZenFlowAI Official</span>
                      <span className="opacity-45">·</span>
                      <span className="text-[var(--zf-orange-hi)]">ลิขสิทธิ์แท้สำหรับ Windows 10/11</span>
                    </div>
                  </div>
                </RevealItem>
                <RevealItem index={1}>
                  <h2 className="text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
                    ทดลองใช้ฟรี 3 วัน บน Windows
                  </h2>
                </RevealItem>
                <RevealItem index={2}>
                  <p className="mt-3 text-base text-[var(--zf-text-2)]">
                    ดาวน์โหลด ติดตั้ง แล้วกดทดลองใช้ฟรี 3 วันในโปรแกรมได้ทันที ไม่ต้องผูกบัตรหรือจ่ายก่อน
                    ครบทั้งระบบดึงสินค้า คิดบท สร้างคลิป 10–20 วินาที ทำรูปโฆษณา ตารางโพสต์รายวัน และรายงานยอดขาย
                  </p>
                </RevealItem>

                <RevealItem index={3}>
                  <div className="mt-8 flex flex-wrap items-start justify-center gap-3.5">
                    <DownloadButton
                      label="ดาวน์โหลดทดลองฟรี 3 วัน"
                      className="inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-bold zf-glow-btn"
                    />
                    <Link
                      href="/manual"
                      className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-full px-6 text-sm font-semibold zf-ghost-btn"
                    >
                      <span>คู่มือการใช้งาน</span>
                      <span aria-hidden="true" className="zf-arrow-nudge">
                        →
                      </span>
                    </Link>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-[var(--zf-text-3)]">
                    <span>
                      ไฟล์ติดตั้งล่าสุด:{" "}
                      <strong className="font-mono text-[var(--zf-silver)]">{INSTALLER_VERSION}</strong> (182.6 MB · Windows 10/11)
                    </span>
                    <Link href="/manual#whats-new" className="font-semibold text-[var(--zf-orange-hi)] hover:underline">
                      ดูสรุปของใหม่ในโปรแกรม →
                    </Link>
                  </div>

                  {/* Visual 2-Step Windows SmartScreen Guide */}
                  <details className="mx-auto mt-5 max-w-xl rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-bg)]/80 px-4 py-3 text-left">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-[var(--zf-silver)]">
                      <span>🛡️ หาก Windows ขึ้นหน้าจอสีฟ้า SmartScreen ให้กดตาม 2 ขั้นนี้</span>
                      <span className="text-[var(--zf-orange-hi)]">ดูภาพวิธีแก้ ▾</span>
                    </summary>
                    <div className="mt-3 grid gap-3 border-t border-[var(--zf-line)] pt-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#2563eb]/40 bg-[#0b3b75] p-3 text-white">
                        <p className="text-[11px] font-bold text-white/80">ขั้นที่ 1 · หน้าต่าง Windows protected your PC</p>
                        <p className="mt-1 text-xs leading-snug text-white/90">
                          กดคำว่า{" "}
                          <span className="rounded bg-white/15 px-1.5 py-0.5 font-semibold underline">
                            More info (ข้อมูลเพิ่มเติม)
                          </span>
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#2563eb]/40 bg-[#0b3b75] p-3 text-white">
                        <p className="text-[11px] font-bold text-white/80">ขั้นที่ 2 · ปุ่มล่างขวาจะปรากฏขึ้น</p>
                        <p className="mt-1 text-xs leading-snug text-white/90">
                          กดปุ่ม{" "}
                          <span className="inline-block rounded border border-white/50 bg-white/20 px-2 py-0.5 font-bold">
                            Run anyway
                          </span>{" "}
                          เพื่อติดตั้งทันที
                        </p>
                      </div>
                    </div>
                  </details>
                </RevealItem>

                <RevealItem index={4}>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[var(--zf-line)] pt-5 text-xs text-[var(--zf-text-2)]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--zf-orange-hi)]" />
                      อัปเดตเวอร์ชันใหม่ฟรีในโปรแกรม
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--zf-orange-hi)]" />
                      ย้ายเครื่องเองได้ 2 ครั้ง / 30 วัน
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--zf-orange-hi)]" />
                      มีทีมงานดูแลทาง LINE @845lmspf และ{" "}
                      <a
                        href={FACEBOOK_PAGE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[var(--zf-orange-line)] underline-offset-2 hover:text-[var(--zf-text)]"
                      >
                        เพจ Facebook ทางการ
                      </a>
                    </span>
                  </div>
                </RevealItem>
              </div>
            </div>

            {/* Android APK Download Card */}
            <div
              id="download-android"
              className="scroll-mt-24 mt-6 relative overflow-hidden rounded-3xl border border-[var(--zf-line)] bg-gradient-to-br from-[var(--zf-surface)] via-[var(--zf-surface)] to-[var(--zf-bg)] p-7 sm:p-10"
            >
              <div className="mx-auto max-w-2xl text-center">
                <div className="mb-4 flex justify-center">
                  <div className="zf-pill-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold">
                    <span className="text-[var(--zf-silver)]">ZenFlowAI Mobile</span>
                    <span className="opacity-45">·</span>
                    <span className="text-[var(--zf-orange-hi)]">Android 8.0+ (APK)</span>
                  </div>
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-3xl">
                  แอปมือถือ ZenFlowAI สำหรับ Android
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
                  ทำคลิป Reels (Google Flow / Meta AI 10–30 วิ), รูปโฆษณา 9:16, ตัดต่อใส่เพลง BGM และข้อความหัวข้อบนมือถือ
                  พร้อมผูกสินค้า Shopee / TikTok Shop และรับสิทธิ์ทดลองใช้ฟรี 3 วันได้ทันทีในแอป
                </p>

                <div className="mt-6 flex flex-wrap items-start justify-center gap-3.5">
                  <AndroidDownloadButton
                    label={`ดาวน์โหลด Android APK (${ANDROID_VERSION})`}
                    className="inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-bold zf-glow-btn"
                  />
                  <a
                    href={LINE_SUPPORT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold zf-ghost-btn"
                  >
                    สอบถาม / ขอช่วยติดตั้งทาง LINE
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-[var(--zf-text-3)]">
                  <span>
                    เวอร์ชันล่าสุด:{" "}
                    <strong className="font-mono text-[var(--zf-silver)]">{ANDROID_VERSION}</strong> ({ANDROID_APK_SIZE} · Android 8.0 ขึ้นไป)
                  </span>
                  <span>·</span>
                  <span>อัปเดตในแอปอัตโนมัติฟรี</span>
                </div>
                <p className="mt-1.5 break-all font-mono text-[11px] text-[var(--zf-text-3)]/80">
                  SHA-256: {ANDROID_SHA256}
                </p>

                {/* 4-Step Android APK & Play Protect Install Guide */}
                <details className="mx-auto mt-5 max-w-xl rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-bg)]/80 px-4 py-3 text-left">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-[var(--zf-silver)]">
                    <span>📱 วิธีติดตั้งไฟล์ APK บนมือถือ Android (รวมวิธีผ่านหน้า Play Protect)</span>
                    <span className="text-[var(--zf-orange-hi)]">ดู 4 ขั้นตอน ▾</span>
                  </summary>
                  <ol className="mt-3 space-y-2.5 border-t border-[var(--zf-line)] pt-3 text-xs leading-relaxed text-[var(--zf-text-2)]">
                    <li>
                      <strong className="text-[var(--zf-text)]">1. ดาวน์โหลดไฟล์ APK:</strong> กดปุ่มด้านบนเพื่อโหลด{" "}
                      <span className="font-mono text-[var(--zf-silver)]">ZenFlowAI-{ANDROID_VERSION.replace(/^v/, "")}.apk</span>{" "}
                      แล้วแตะเปิดไฟล์จากแถบแจ้งเตือนหรือโฟลเดอร์ Downloads
                    </li>
                    <li>
                      <strong className="text-[var(--zf-text)]">2. อนุญาตติดตั้งแอปจากเบราว์เซอร์:</strong>{" "}
                      หากระบบถาม ให้กด <em>ตั้งค่า → อนุญาตจากแหล่งนี้ (Allow from this source)</em>
                    </li>
                    <li>
                      <strong className="text-[var(--zf-text)]">3. หาก Play Protect บล็อกการติดตั้ง:</strong>{" "}
                      เปิดแอป <em>Play Store → รูปโปรไฟล์มุมขวาบน → Play Protect → ไอคอนฟันเฟืองมุมขวาบน → ปิด “สแกนแอปด้วย Play Protect” ชั่วคราว</em>{" "}
                      แล้วกลับมาแตะไฟล์ APK เพื่อติดตั้ง (ติดตั้งเสร็จแล้วเปิดกลับได้ตามปกติ)
                    </li>
                    <li>
                      <strong className="text-[var(--zf-text)]">4. เปิดแอปและทดลองฟรี 3 วัน:</strong>{" "}
                      เข้าแอป ZenFlowAI แล้วกดรับสิทธิ์ทดลองฟรี 3 วันได้ทันที (คีย์แอปมือถือแยกจากคีย์คอมพิวเตอร์ Windows)
                    </li>
                  </ol>
                </details>
              </div>
            </div>
          </RevealGroup>
        </section>
      </main>

      {/* ZenFlowAI Brand Footer */}
      <footer className="border-t border-[var(--zf-line)] bg-[var(--zf-surface)]/55">
        <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 md:py-14">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <Link href="/#top" className="inline-block">
                <Image
                  src={assetUrl("/zenflow-wordmark.png")}
                  alt="ZenFlowAI — Affiliate Content & Auto-Publishing Studio"
                  width={615}
                  height={173}
                  className="h-14 w-auto select-none object-contain"
                />
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--zf-text-2)]">
                ซอฟต์แวร์ AI บน Windows สำหรับทำการตลาด Affiliate อัตโนมัติ ดึงสินค้า Shopee &amp; TikTok Shop
                คิดบทพากย์ไทย สร้างคลิป Reels 10–30 วิ และรูปโฆษณา 9:16 พร้อมทยอยโพสต์ลง 8 ช่องทางและรายงานยอดขายในตัว
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 font-bold text-[var(--zf-orange-hi)]">
                  {INSTALLER_VERSION} · Windows 10/11
                </span>
                <Link
                  href="/free"
                  className="font-medium text-[var(--zf-text-2)] transition-colors hover:text-[var(--zf-orange-hi)]"
                >
                  คลังพรอมต์ป้ายยา ฟรี 50 แบบ →
                </Link>
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--zf-text-2)] transition-colors hover:text-[var(--zf-orange-hi)]"
                >
                  Facebook — ZenFlowAI by TEPYLIX ↗
                </a>
              </div>
              <p className="mt-4 text-xs text-[var(--zf-text-3)]">
                © {new Date().getFullYear()} ZenFlowAI. All rights reserved.
              </p>
            </div>

            {/* Highlights Column */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--zf-text-3)]">
                ฟีเจอร์เด่น {INSTALLER_VERSION}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[var(--zf-text-2)]">
                <li>• ผู้ช่วย AI ภาษาไทย v2 (`Ctrl+.`) ตรวจคำเคลมและปัญหา</li>
                <li>• เลือกโมเดล Flow (Omni 1.2 / Veo 3.1) + พรีวิว BGM 5 จุด</li>
                <li>• วาง Shopee ยกหน้า TSV + แยกคิวโพสต์อิสระ</li>
                <li>• แคปชั่นล็อกชื่อสินค้า + สำรอง SQLite พร้อม Rollback</li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--zf-text-3)]">
                เมนูลัด ZenFlowAI
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
                <li>
                  <a href="#showcase" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    โหมดการทำงาน
                  </a>
                </li>
                <li>
                  <a href="#samples" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    ตัวอย่างผลงานจริง
                  </a>
                </li>
                <li>
                  <a href="#features" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    ความสามารถครบวงจร
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    แพ็กเกจราคา
                  </a>
                </li>
                <li>
                  <a href="#tutorial" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    วิดีโอสอนใช้งาน (9 บท)
                  </a>
                </li>
                <li>
                  <a href="#guide" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    5 ขั้นตอนอัตโนมัติ
                  </a>
                </li>
                <li>
                  <a href="#ai-quota" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    โควตา AI &amp; คลิป/วัน
                  </a>
                </li>
                <li>
                  <a href="#download-android" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    ดาวน์โหลด Android ({ANDROID_VERSION})
                  </a>
                </li>
                <li>
                  <Link href="/manual" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    คู่มือการใช้งาน
                  </Link>
                </li>
                <li>
                  <Link href="/key" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    เช็กสถานะคีย์ / กู้คีย์
                  </Link>
                </li>
                <li>
                  <a href="#faq" className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]">
                    คำถามที่พบบ่อย
                  </a>
                </li>
                <li>
                  <a
                    href={LINE_SUPPORT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                  >
                    LINE @845lmspf
                  </a>
                </li>
                <li>
                  <a
                    href={FACEBOOK_PAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                  >
                    เพจ Facebook ทางการ ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--zf-line)] pt-6 text-xs text-[var(--zf-text-3)] sm:flex-row">
            <div className="flex items-center gap-2">
              <span className="font-bold italic text-[var(--zf-silver)]">
                ZenFlow<span className="text-[var(--zf-orange-hi)]">AI</span>
              </span>
              <span>· AI Affiliate Content &amp; Auto-Publishing Studio</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <Link href="/privacy" className="hover:text-[var(--zf-text)]">
                นโยบายความเป็นส่วนตัว
              </Link>
              <Link href="/terms" className="hover:text-[var(--zf-text)]">
                ข้อกำหนดการใช้งาน
              </Link>
              <span>โปรแกรมนี้ไม่ได้เป็นของหรือรับรองโดย Shopee, Meta, Google หรือ TikTok</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
