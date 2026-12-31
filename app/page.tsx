import Link from "next/link";
import { AiQuotaSection } from "./zenflow/components/AiQuotaSection";
import { AndroidDownloadButton } from "./zenflow/components/AndroidDownloadButton";
import { AndroidPlayProtectGuide } from "./zenflow/components/AndroidPlayProtectGuide";
import { ChannelIcon } from "./zenflow/components/ChannelIcon";
import { DownloadButton } from "./zenflow/components/DownloadButton";
import { FaqAccordion } from "./zenflow/components/FaqAccordion";
import { FeatureHighlightGallery } from "./zenflow/components/FeatureHighlightGallery";
import { FlashBanner } from "./zenflow/components/FlashBanner";
import { GuideTabs } from "./zenflow/components/GuideTabs";
import { HeroSection } from "./zenflow/components/HeroSection";
import { Icon } from "./zenflow/components/Icon";
import { Navbar } from "./zenflow/components/Navbar";
import { PricingSection } from "./zenflow/components/PricingSection";
import { PromoSpotlight } from "./zenflow/components/PromoSpotlight";
import { ProgramScreens } from "./zenflow/components/ProgramScreens";
import { SampleGallery } from "./zenflow/components/SampleGallery";
import { SiteFooter } from "./zenflow/components/SiteFooter";
import { StudioShowcase } from "./zenflow/components/StudioShowcase";
import { TutorialSection } from "./zenflow/components/TutorialSection";
import {
  ANDROID_APK_SIZE,
  ANDROID_VERSION,
  ANDROID_WHATS_NEW,
  FEATURE_SPECS,
  INSTALLER_VERSION,
  LINE_SUPPORT_URL,
  PLATFORM_SPECS,
} from "./zenflow/content";

const SYSTEM_REQUIREMENTS = [
  {
    platform: "คอมพิวเตอร์",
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
      {
        label: "มือถือ Android",
        value: "Android 8.0 ขึ้นไป (ใช้แอปมือถือเดี่ยว ๆ ไม่ต้องมีคอม หรือเชื่อมคอมโพสต์ Shopee Video)",
      },
      { label: "สิทธิ์การใช้งาน", value: "1 คีย์ต่อ 1 เครื่อง · ย้ายเครื่องเองได้ 2 ครั้ง / 30 วัน" },
    ],
  },
];

const FREE_PROMPT_CATEGORIES = [
  {
    id: "hook",
    title: "ฮุกเปิดคลิป 8 แบบ",
    description: "เปิดด้วยปัญหา ราคา Before/After ตั้งคำถาม POV และข้อความขึ้นจอ 3 วิแรก",
  },
  {
    id: "script",
    title: "สคริปต์ 15 วิ 7 แบบ",
    description: "บทพากย์ไทยพร้อมโครงสร้างปัญหา→ทางแก้ แบบไม่โชว์หน้า ทดสอบ A/B และพากย์เสียง AI",
  },
  {
    id: "caption",
    title: "แคปชัน & แฮชแท็ก 6 แบบ",
    description: "แคปชัน Facebook Reels, TikTok สั้น คอมเมนต์ปักลิงก์ ตอบลูกค้า และชุดแฮชแท็ก 30 อัน",
  },
  {
    id: "image",
    title: "พรอมต์รูปโฆษณา 10 แบบ",
    description: "ภาพสินค้าแนวตั้ง 9:16 ในครัวจริง พื้นขาว E-commerce ปกมีพาดหัว และเทียบขนาดมือ",
  },
  {
    id: "video",
    title: "พรอมต์คลิป AI 8 แบบ",
    description: "คำสั่งสร้างวิดีโอ 9:16 สำหรับ Google Flow / Veo หมุนโชว์ 360° เปิดกล่อง และต่อ 2 ช็อต",
  },
  {
    id: "plan",
    title: "คัดสินค้า & วางแผน 11 แบบ",
    description: "ประเมินสินค้าน่าทำ มุมขาย 10 มุม แผนโพสต์ 7 วัน คำนวณเป้ารายได้ และเช็กคำโฆษณา",
  },
];

export default function ZenFlowHomePage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />

      <main>
        <HeroSection />
        <PromoSpotlight />
        <SampleGallery />
        <ProgramScreens />

        <section id="features" className="zf-section zf-band">
          <div className="zf-wrap">
            <h2 className="zf-h2">ทำแทนคุณตั้งแต่เลือกสินค้าจนดูยอดขาย</h2>
            <p className="zf-lead">สรุปจุดเด่นครบใน 4 ภาพ กดที่แต่ละภาพเพื่อขยายดูรายละเอียดเต็มจอ</p>
            <FeatureHighlightGallery />
            <ul className="mt-10 grid gap-x-12 md:grid-cols-2 xl:grid-cols-3">
              {FEATURE_SPECS.map((feature) => (
                <li key={feature.id} className="border-t border-[var(--zf-line-strong)] py-6">
                  <h3 className="text-xl font-semibold leading-snug">{feature.shortTitle}</h3>
                  <p className="mt-2 text-base text-[var(--zf-text-2)]">{feature.short}</p>
                  <details className="zf-fold mt-1">
                    <summary className="min-h-11! justify-start! text-sm text-[var(--zf-orange-text)]!">
                      ดูรายละเอียด
                      <Icon name="down" />
                    </summary>
                    <p className="pb-2 text-sm leading-relaxed text-[var(--zf-text-2)]">{feature.description}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <StudioShowcase />

        <section id="platforms" className="zf-section zf-band">
          <div className="zf-wrap">
            <h2 className="zf-h2">แต่ละช่องทางโพสต์อย่างไร</h2>
            <p className="zf-lead">ดูได้ว่าลิงก์ขายไปอยู่ตรงไหน และคุมการโพสต์อย่างไรบ้าง</p>
            <div className="mt-6 divide-y divide-[var(--zf-line)] rounded-[20px] border border-[var(--zf-line)] bg-[var(--zf-bg)] px-4 md:hidden">
              {PLATFORM_SPECS.map((platform) => (
                <details key={platform.id} className="zf-fold">
                  <summary>
                    <span className="flex items-center gap-3">
                      <ChannelIcon id={platform.channel} className="h-6 w-6" />
                      {platform.name}
                    </span>
                    <Icon name="down" />
                  </summary>
                  <dl className="space-y-3 pb-4 text-base">
                    <div>
                      <dt className="text-sm text-[var(--zf-text-3)]">วิธีโพสต์</dt>
                      <dd>{platform.publishMethod}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-[var(--zf-text-3)]">ลิงก์ขายและป้าย AI</dt>
                      <dd>{platform.productLink}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-[var(--zf-text-3)]">การควบคุม</dt>
                      <dd>{platform.safetyControl}</dd>
                    </div>
                  </dl>
                </details>
              ))}
            </div>
            <div className="mt-8 hidden rounded-[20px] border border-[var(--zf-line)] bg-[var(--zf-bg)] md:block">
              <table className="w-full text-left text-base">
                <thead className="text-sm text-[var(--zf-text-2)]">
                  <tr className="border-b border-[var(--zf-line)]">
                    <th className="w-[24%] px-6 py-4 font-medium">ช่องทาง</th>
                    <th className="px-6 py-4 font-medium">วิธีโพสต์</th>
                    <th className="px-6 py-4 font-medium">ลิงก์ขายและป้าย AI</th>
                    <th className="px-6 py-4 font-medium">การควบคุม</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--zf-line)]">
                  {PLATFORM_SPECS.map((platform) => (
                    <tr key={platform.id} className="align-top">
                      <td className="px-6 py-4 font-semibold">
                        <span className="flex items-start gap-3">
                          <ChannelIcon id={platform.channel} className="mt-0.5 h-6 w-6" />
                          {platform.name}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {platform.publishMethod}
                      </td>
                      <td className="px-6 py-4 text-[var(--zf-text-2)]">
                        {platform.productLink}
                      </td>
                      <td className="px-6 py-4 text-[var(--zf-text-2)]">
                        {platform.safetyControl}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <TutorialSection />
        <GuideTabs />
        <PricingSection />

        <section id="download" className="zf-section zf-band">
          <div className="zf-wrap">
            <h2 className="zf-h2">ดาวน์โหลด แล้วทดลองฟรี 3 วัน</h2>
            <p className="zf-lead">ไม่ต้องผูกบัตรหรือจ่ายก่อน ติดตั้งแล้วกดทดลองใช้ฟรีในโปรแกรมได้ทันที</p>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="zf-card-elevated flex flex-col rounded-[22px] border border-[var(--zf-orange-line)] bg-[var(--zf-bg)] p-6 sm:p-8">
                <Icon name="computer" className="h-9 w-9 text-[var(--zf-orange-text)]" />
                <h3 className="mt-4 text-2xl font-bold leading-snug">โปรแกรม Windows</h3>
                <p className="mt-2 text-base text-[var(--zf-text-2)]">
                  ครบทุกอย่าง ตั้งแต่ดึงสินค้า ทำคลิป 10–30 วินาที ทำรูปโฆษณา ตั้งตารางโพสต์ จนถึงรายงานยอดขาย
                </p>
                <div className="mt-6">
                  <DownloadButton label="ดาวน์โหลดสำหรับ Windows" className="zf-btn zf-glow-btn" />
                </div>
                <p className="mt-3 text-sm text-[var(--zf-text-2)]">
                  รุ่น {INSTALLER_VERSION} ขนาด 196 MB สำหรับ Windows 10 / 11{" "}
                  <Link href="/manual#whats-new" className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-4">
                    ดูของใหม่
                  </Link>
                </p>
                <details className="zf-fold mt-5 border-t border-[var(--zf-line)]">
                  <summary>
                    ถ้า Windows ขึ้นหน้าจอสีฟ้า SmartScreen
                    <Icon name="down" />
                  </summary>
                  <ol className="list-decimal space-y-2 pb-2 pl-5 text-base text-[var(--zf-text-2)]">
                    <li>
                      กดคำว่า <strong className="text-[var(--zf-text)]">More info (ข้อมูลเพิ่มเติม)</strong>
                    </li>
                    <li>
                      กดปุ่ม <strong className="text-[var(--zf-text)]">Run anyway</strong> ที่มุมขวาล่างเพื่อติดตั้ง
                    </li>
                  </ol>
                </details>
              </article>

              <article
                id="download-android"
                className="zf-card-elevated flex scroll-mt-24 flex-col rounded-[22px] border border-[var(--zf-orange-line)] bg-[var(--zf-bg)] p-6 sm:p-8"
              >
                <Icon name="phone" className="h-9 w-9 text-[var(--zf-orange-text)]" />
                <h3 className="mt-4 text-2xl font-bold leading-snug">แอปมือถือ Android</h3>
                <p className="mt-2 text-base text-[var(--zf-text-2)]">
                  ทำคลิปพากย์ไทย 10–30 วิ (Google Flow / Meta AI) และรูปโฆษณา 9:16 ตัดต่อใส่เพลง BGM นำเข้าลิงก์ CSV
                  แล้วจัดคิวช่วยโพสต์ครบ 6 ช่องทาง (Shopee Video ปักหลายชิ้น + Sub ID, TikTok Showcase, Facebook
                  Reels/กลุ่ม, IG Reels, YouTube Shorts) จบในมือถือไม่ต้องมีคอม
                </p>
                <div className="mt-6">
                  <AndroidDownloadButton label="ดาวน์โหลดสำหรับ Android" className="zf-btn zf-glow-btn" />
                </div>
                <p className="mt-3 text-sm text-[var(--zf-text-2)]">
                  รุ่น {ANDROID_VERSION} ขนาด {ANDROID_APK_SIZE} สำหรับ Android 8.0 ขึ้นไป · ทดลองฟรี 3 วัน
                </p>
                <details className="zf-fold mt-5 border-t border-[var(--zf-line)]">
                  <summary>
                    ของใหม่ในแอป Android {ANDROID_VERSION}
                    <Icon name="down" />
                  </summary>
                  <ul className="list-disc space-y-2 pb-2 pl-5 text-base text-[var(--zf-text-2)]">
                    {ANDROID_WHATS_NEW.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </details>
                <AndroidPlayProtectGuide />
              </article>
            </div>
          </div>
        </section>

        <section className="zf-section">
          <div className="zf-wrap grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <div>
              <h2 className="zf-h2">พรอมต์ฟรี 50 แบบ</h2>
              <p className="zf-lead">ใส่ข้อมูลสินค้าครั้งเดียว ระบบเติมให้ทุกพรอมต์ แล้วก๊อปไปใช้ได้เลย</p>
              <Link href="/free" className="zf-btn zf-ghost-btn mt-6">
                เปิดดูทั้งหมด
              </Link>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {FREE_PROMPT_CATEGORIES.map((category) => (
                <li key={category.id} className="border-t border-[var(--zf-line)]">
                  <Link href={`/free?cat=${category.id}`} className="group flex min-h-14 items-center gap-3 py-4">
                    <span className="flex-1">
                      <span className="block text-lg font-semibold leading-snug group-hover:text-[var(--zf-orange-text)]">
                        {category.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-[var(--zf-text-2)]">{category.description}</span>
                    </span>
                    <Icon name="right" className="h-5 w-5 text-[var(--zf-text-3)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqAccordion />

        <section id="requirements" className="zf-section">
          <div className="zf-wrap">
            <h2 className="zf-h2">เครื่องและบัญชีที่ต้องมี</h2>
            <p className="zf-lead">
              ไม่แน่ใจว่าเครื่องใช้ได้ไหม ส่งรูปสเปกมาทาง{" "}
              <a
                href={LINE_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-4"
              >
                LINE
              </a>{" "}
              ทีมงานเช็กให้ฟรีก่อนซื้อ
            </p>
            <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2">
              {SYSTEM_REQUIREMENTS.map((group) => (
                <div key={group.platform}>
                  <h3 className="text-lg font-semibold">{group.platform}</h3>
                  <dl className="mt-3 divide-y divide-[var(--zf-line)] border-y border-[var(--zf-line)]">
                    {group.specs.map((row) => (
                      <div key={row.label} className="grid gap-x-4 py-3 sm:grid-cols-[180px_1fr]">
                        <dt className="text-base text-[var(--zf-text-2)]">{row.label}</dt>
                        <dd className="text-base font-medium">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <AiQuotaSection />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
