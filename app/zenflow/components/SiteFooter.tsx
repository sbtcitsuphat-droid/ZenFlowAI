import Image from "next/image";
import Link from "next/link";
import {
  assetUrl,
  CHRISTMAS_THEME_ENABLED,
  FACEBOOK_PAGE_URL,
  LINE_ADD_FRIEND_IMG,
  LINE_ADD_FRIEND_URL,
  LINE_QR_IMG,
} from "../content";
import { FooterForest } from "./FestiveDecor";

const GROUPS = [
  {
    title: "โปรแกรม",
    links: [
      { href: "/#samples", label: "ผลงานจริง" },
      { href: "/#features", label: "ความสามารถ" },
      { href: "/#platforms", label: "ช่องทางโพสต์" },
      { href: "/#pricing", label: "ราคา" },
      { href: "/#download", label: "ดาวน์โหลด" },
    ],
  },
  {
    title: "วิธีใช้",
    links: [
      { href: "/#tutorial", label: "วิดีโอสอน" },
      { href: "/#guide", label: "3 ขั้นตอนสร้างงาน" },
      { href: "/manual", label: "คู่มือ" },
      { href: "/free", label: "พรอมต์ฟรี 50 แบบ" },
      { href: "/#ai-quota", label: "โควตา AI ต่อวัน" },
    ],
  },
  {
    title: "ช่วยเหลือ",
    links: [
      { href: "/key", label: "เช็กคีย์ / กู้คีย์" },
      { href: "/#faq", label: "คำถามที่พบบ่อย" },
      { href: LINE_ADD_FRIEND_URL, label: "LINE @845lmspf" },
      { href: FACEBOOK_PAGE_URL, label: "เพจ Facebook" },
    ],
  },
  {
    title: "ข้อตกลง",
    links: [
      { href: "/privacy", label: "นโยบายความเป็นส่วนตัว" },
      { href: "/terms", label: "ข้อกำหนดการใช้งาน" },
    ],
  },
];

const LINK_CLASS =
  "inline-flex min-h-11 items-center text-base text-[var(--zf-text-2)] hover:text-[var(--zf-orange-text)]";

export function SiteFooter() {
  return (
    <footer className="zf-footer border-t border-[var(--zf-line)]">
      <FooterForest />
      <div className="zf-wrap grid gap-10 pt-8 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:pb-12">
        <div>
          <Link href="/#top" className="inline-flex items-center gap-3">
            <span className="relative inline-flex">
              <Image
                src={assetUrl("/zenflow-logo.jpg")}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-xl object-cover"
              />
            </span>
            <span className="text-2xl font-extrabold tracking-tight">
              ZenFlow<span className="text-[var(--zf-orange-text)]">AI</span>
            </span>
          </Link>
          {CHRISTMAS_THEME_ENABLED && (
            <p className="zf-season zf-season-note mt-4 text-base font-semibold">
              สุขสันต์วันคริสต์มาส &amp; สวัสดีปีใหม่ 2570 จากทีมงาน ZenFlowAI
            </p>
          )}
          <p className="mt-4 max-w-[46ch] text-base text-[var(--zf-text-2)]">
            โปรแกรมบน Windows และแอป Android สำหรับทำคลิปขายของ และโพสต์ Affiliate ให้อัตโนมัติ
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] p-3.5">
            <div className="shrink-0 rounded-xl bg-white p-1.5 shadow-sm">
              <Image
                src={assetUrl(LINE_QR_IMG)}
                alt="QR Code เพิ่มเพื่อน LINE ทางการ ZenFlowAI (@845lmspf)"
                width={96}
                height={96}
                className="h-24 w-24 object-contain"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm font-bold text-[var(--zf-text)]">ติดต่อทีมงานทาง LINE OA</p>
              <p className="mt-0.5 text-xs text-[var(--zf-text-2)]">สแกน QR หรือกดปุ่มเพิ่มเพื่อน @845lmspf</p>
              <a
                href={LINE_ADD_FRIEND_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="เพิ่มเพื่อน LINE ทางการ ZenFlowAI @845lmspf"
                className="mt-2.5 inline-flex items-center rounded-lg transition-transform hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zf-orange)]"
              >
                <Image
                  src={assetUrl(LINE_ADD_FRIEND_IMG)}
                  alt="เพิ่มเพื่อน"
                  width={116}
                  height={36}
                  className="h-9 w-auto"
                />
              </a>
            </div>
          </div>

          <p className="mt-4 text-sm text-[var(--zf-text-3)]">
            โปรแกรมนี้ไม่ได้เป็นของหรือรับรองโดย Shopee, Meta, Google หรือ TikTok
          </p>
          <p className="mt-1 text-sm text-[var(--zf-text-3)]">
            © {new Date().getFullYear()} ZenFlowAI. All rights reserved.
          </p>
        </div>

        <nav aria-label="ลิงก์ท้ายเว็บ" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="text-base font-semibold">{group.title}</h2>
              <ul className="mt-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("https://") ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={LINK_CLASS}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
