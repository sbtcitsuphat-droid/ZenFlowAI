import {
  ANDROID_VERSION,
  FACEBOOK_PAGE_URL,
  INSTALLER_VERSION,
  LINE_SUPPORT_URL,
} from "../content";
import { Icon } from "./Icon";

interface UsageStory {
  id: string;
  persona: string;
  roleTag: string;
  highlight: string;
  quote: string;
  resultTag: string;
}

const TRUST_PILLARS = [
  {
    value: `${INSTALLER_VERSION} · ${ANDROID_VERSION}`,
    label: "อัปเดตต่อเนื่องทั้ง PC & Android",
    detail: "พัฒนาและปรับปรุงตามหน้าเว็บจริงตลอดเวลา อัปเดตฟรีตลอดอายุการใช้งาน",
  },
  {
    value: "ฟรี 3 วัน",
    label: "ทดลองใช้งานจริงก่อนตัดสินใจ",
    detail: "ไม่ต้องผูกบัตร ไม่ต้องใส่คีย์ โหลดแล้วทดสอบสร้างคลิปและโพสต์ได้ทันที",
  },
  {
    value: "100%",
    label: "ข้อมูลและบัญชีอยู่ในเครื่องคุณ",
    detail: "คีย์ AI และบัญชีโซเชียลเข้ารหัสเก็บไว้ในเครื่อง ไม่มีส่งออกเซิร์ฟเวอร์อื่น",
  },
  {
    value: "คนไทยดูแล",
    label: "คู่มือ 82 หน้า + วิดีโอ 4 ชุด",
    detail: "ติดปัญหาส่งข้อมูลตรวจสอบได้ใน 1 คลิก หรือทักทีมงานทาง LINE และ Facebook",
  },
];

const USAGE_STORIES: UsageStory[] = [
  {
    id: "office-affiliate",
    persona: "สายทำนายหน้าควบงานประจำ",
    roleTag: "Shopee Affiliate · ตั้งตารางโพสต์",
    highlight: "ตั้งคิวล่วงหน้าทีเดียว ปล่อยรันเองทั้งสัปดาห์",
    quote:
      "เลือกสินค้าจาก Shopee ทีเดียวเป็นชุด 10–20 ชิ้น ให้ AI เขียนบทพากย์ไทย ทำคลิป แล้วตั้งรอบโพสต์รายวันไว้ ตอนไปทำงานหรือปิดคอมแล้วเปิดใหม่ งานก็เดินต่อให้เองโดยไม่โพสต์ซ้ำ",
    resultTag: "ประหยัดเวลาตัดต่อหลายชั่วโมงต่อวัน",
  },
  {
    id: "multi-page-fb",
    persona: "เจ้าของหลายเพจ & กลุ่ม Facebook",
    roleTag: "Facebook Reels · ปักลิงก์คอมเมนต์แรก",
    highlight: "คุมหลายเพจพร้อมกัน ลิงก์ไม่หลุด ป้าย AI ครบ",
    quote:
      "แยกคิวลงได้ทั้งเพจ กลุ่ม และโปรไฟล์ส่วนตัว พร้อมวางลิงก์ขายในคอมเมนต์แรกและติดป้าย AI ให้ครบตามกติกา แถมดูรายงานยอดวิวกับออเดอร์แยกตามคลิปและเพจได้ในหน้าเดียว",
    resultTag: "ลงคอนเทนต์สม่ำเสมอทุกเพจ",
  },
  {
    id: "tiktok-shopee-video",
    persona: "สายปักตะกร้า TikTok & Shopee Video",
    roleTag: "TikTok Shop · มือถือ Android",
    highlight: "ตรวจคลิปเทียบสินค้าจริงก่อนปล่อยโพสต์",
    quote:
      "เปิดโหมดตรวจคลิปเทียบกับรูปสินค้าจริงและตรวจกฎก่อนโพสต์ ช่วยลดปัญหาคลิปไม่ตรงปก ปักตะกร้า TikTok Shop อัตโนมัติ และส่งคลิปลง Shopee Video ผ่านมือถือ Android ได้พร้อมกันหลายเครื่อง",
    resultTag: "ลดงานผิดพลาด มั่นใจก่อนปล่อยจริง",
  },
  {
    id: "beginner-non-editor",
    persona: "มือใหม่ที่ไม่ถนัดตัดต่อวิดีโอ",
    roleTag: "สร้างงาน 3 ขั้น · Creative Studio",
    highlight: "เริ่มจากศูนย์ก็โพสต์คลิปแรกได้ในไม่กี่นาที",
    quote:
      "เมนูภาษาไทยทั้งหมด สร้างงานแค่ 3 ขั้นตอน มีโหมดสินค้าล้วนไม่ต้องออกกล้อง มีคลิปสอนมือใหม่ 3 นาทีและคู่มือภาพทีละขั้น ถ้าอยากแต่งเพิ่มก็ใส่ซับไทย เพลง และภาพซ้อนใน Creative Studio ได้เลย",
    resultTag: "ไม่ต้องจ้างตัดต่อ ไม่ต้องลงหลายแอป",
  },
];

export function SocialProofSection() {
  return (
    <section id="reviews" className="zf-section zf-band">
      <div className="zf-wrap">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="zf-festive-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
              ความมั่นใจจากผู้ใช้งานจริง
            </span>
            <h2 className="zf-h2 mt-3">ออกแบบจากหน้างานจริงของสายขาย Affiliate</h2>
            <p className="zf-lead">
              ทดลองใช้ฟรี 3 วันก่อนตัดสินใจ ดูตัวอย่างคลิปที่โพสต์จริง อัปเดตเวอร์ชั่นต่อเนื่อง และมีทีมงานคนไทยคอยดูแล
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="zf-btn zf-ghost-btn min-h-11! px-4! py-2! text-sm!"
            >
              ติดตามอัปเดตที่เพจ Facebook ↗
            </a>
            <a
              href={LINE_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="zf-btn zf-glow-btn min-h-11! px-4! py-2! text-sm!"
            >
              สอบถามทีมงาน LINE @845lmspf
            </a>
          </div>
        </div>

        {/* 4 Verifiable Trust Pillars */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.label}
              className="rounded-[20px] border border-[var(--zf-orange-line)]/50 bg-[var(--zf-bg)] p-5"
            >
              <p className="text-2xl font-extrabold tracking-tight text-[var(--zf-orange-text)]">
                {pillar.value}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-[var(--zf-text)]">{pillar.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--zf-text-2)]">{pillar.detail}</p>
            </div>
          ))}
        </div>

        {/* 4 Real Seller Workflow Stories */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {USAGE_STORIES.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between rounded-[20px] border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] p-6 transition-colors hover:border-[var(--zf-orange-line)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--zf-orange-text)]">
                    <span aria-hidden="true">★★★★★</span>
                    <span>{story.persona}</span>
                  </span>
                  <span className="rounded-full border border-[var(--zf-line)] bg-[var(--zf-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--zf-text-2)]">
                    {story.roleTag}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--zf-text)]">
                  “{story.highlight}”
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--zf-text-2)]">{story.quote}</p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-[var(--zf-line)] pt-3.5 text-xs font-semibold text-[var(--zf-ok-text)]">
                <Icon name="check" className="h-4 w-4" />
                <span>{story.resultTag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
