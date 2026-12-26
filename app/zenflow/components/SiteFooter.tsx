import Image from "next/image";
import Link from "next/link";
import { assetUrl, CHRISTMAS_THEME_ENABLED, FACEBOOK_PAGE_URL, LINE_SUPPORT_URL } from "../content";
import { SantaHatBadge } from "./FestiveDecor";

const GROUPS = [
  {
    title: "โปรแกรม",
    links: [
      { href: "/#samples", label: "ผลงานจริง" },
      { href: "/#features", label: "ความสามารถ" },
      { href: "/#platforms", label: "ช่องทางโพสต์" },
      { href: "/#reviews", label: "รีวิว & ความมั่นใจ" },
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
      { href: LINE_SUPPORT_URL, label: "LINE @845lmspf" },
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
    <footer className="border-t border-[var(--zf-line)]">
      <div className="zf-wrap grid gap-10 pt-12 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:pb-12">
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
              <SantaHatBadge />
            </span>
            <span className="text-2xl font-extrabold tracking-tight">
              ZenFlow<span className="text-[var(--zf-orange-text)]">AI</span>
            </span>
          </Link>
          {CHRISTMAS_THEME_ENABLED && (
            <p className="mt-4">
              <span className="zf-festive-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
                <span aria-hidden="true">🎄</span>
                สุขสันต์วันคริสต์มาส &amp; สวัสดีปีใหม่ 2570 จากทีมงาน ZenFlowAI
              </span>
            </p>
          )}
          <p className="mt-4 max-w-[46ch] text-base text-[var(--zf-text-2)]">
            โปรแกรมบน Windows และแอป Android สำหรับทำคลิปขายของ และโพสต์ Affiliate ให้อัตโนมัติ
          </p>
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
