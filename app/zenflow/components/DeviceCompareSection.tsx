import {
  ANDROID_VERSION,
  INSTALLER_VERSION,
  PROMO_END_LABEL,
} from "../content";
import { Icon } from "./Icon";

interface CompareRow {
  topic: string;
  windows: string;
  android: string;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: "เหมาะกับใคร",
    windows: "สายทำคลิปจำนวนมาก ปั้นหลายช่อง วางตารางโพสต์ทั้งสัปดาห์",
    android: "สายทำคลิปไวจากมือถือ พกพาสะดวก โพสต์ตรงจากเครื่องไม่ต้องเปิดคอม",
  },
  {
    topic: "สร้างคลิป AI & พากย์ไทย",
    windows: "คลิป 10–30 วิ · พากย์ไทย AI · ซับไทย 10 ฟอนต์ · หลายสไตล์บทพูด",
    android: "คลิป 10–30 วิ · พากย์ไทย AI · การ์ดสไตล์คลิป 12 แบบพร้อมตัวอย่าง",
  },
  {
    topic: "รูปโฆษณา 9:16",
    windows: "รองรับครบ · ใส่หัวข้อและจุดเด่นสินค้าอัตโนมัติ",
    android: "รองรับครบ · สร้างรูปโฆษณาแนวตั้งพร้อมโพสต์ทันที",
  },
  {
    topic: "การสร้างงานแบบชุด (Batch)",
    windows: "ดึงสินค้าจากเว็บในแอป สร้างชุดงานรวดเดียวสูงสุด 500 งาน",
    android: "สร้างทีละงานและจัดคิวช่วยโพสต์ต่อเนื่องบนมือถือ",
  },
  {
    topic: "ตัดต่อ & ตรวจกฎก่อนโพสต์",
    windows: "Creative Studio 6 ขั้น · ZenMix · ตรวจคลิปเทียบสินค้าจริง + ตรวจกฎ AI",
    android: "พรีวิวก่อนโพสต์ · ใส่เพลง ข้อความ และคุมจังหวะคลิปครบในมือถือ",
  },
  {
    topic: "ช่องทางที่รองรับ & ลิงก์สินค้า",
    windows: "โพสต์อัตโนมัติครบ 6 ช่องทาง + เชื่อมมือถือโพสต์ Shopee Video สูงสุด 6 ชิ้น",
    android: "จัดคิวช่วยโพสต์ครบ 6 ช่องทาง ผูกสินค้า Shopee / TikTok Shop ได้ตรงจากมือถือ",
  },
  {
    topic: "สิทธิ์การใช้งาน & ราคา",
    windows: `1 คีย์ 1 เครื่อง (แยกจากมือถือ) · เริ่ม ฿290 / ขายขาด ฿899 (${PROMO_END_LABEL})`,
    android: `1 คีย์ 1 เครื่อง (แยกจากคอม) · เริ่ม ฿290 / ขายขาด ฿899 (${PROMO_END_LABEL})`,
  },
];

export function DeviceCompareSection() {
  return (
    <section id="compare" className="zf-section zf-band">
      <div className="zf-wrap">
        <h2 className="zf-h2">เลือกคอม Windows หรือแอปมือถือ Android ดี?</h2>
        <p className="zf-lead">
          ทั้งสองเวอร์ชันทดลองใช้ฟรี 3 วัน และราคาเท่ากันทุกแพ็กเกจ (คีย์คอมและคีย์มือถือแยกกัน) เทียบจุดเด่นก่อนเลือกได้เลย
        </p>

        {/* Quick decision summary cards */}
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <div className="zf-card-elevated rounded-[20px] border border-[var(--zf-orange-line)] bg-[var(--zf-bg)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]">
                  <Icon name="computer" className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-snug">โปรแกรมคอม Windows</h3>
                  <p className="text-xs text-[var(--zf-text-2)]">รุ่น {INSTALLER_VERSION} · Windows 10 / 11</p>
                </div>
              </div>
              <span className="rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--zf-orange-text)]">
                ครบเครื่องสุด
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--zf-text-2)]">
              เหมาะกับคนที่ต้องการ <strong className="font-semibold text-[var(--zf-text)]">สร้างคลิปทีละหลายสิบ–500 งาน</strong> ตัดต่อละเอียดใน Creative Studio ตั้งตารางโพสต์อัตโนมัติทั้งเดือน และดูรายงานยอดขาย
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
              <a href="#download" className="text-[var(--zf-orange-text)] underline underline-offset-4">
                ดาวน์โหลด Windows ฟรี 3 วัน ↓
              </a>
            </div>
          </div>

          <div className="zf-card-elevated rounded-[20px] border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--zf-surface-2)] text-[var(--zf-text)]">
                  <Icon name="phone" className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-snug">แอปมือถือ Android</h3>
                  <p className="text-xs text-[var(--zf-text-2)]">รุ่น {ANDROID_VERSION} · Android 8.0 ขึ้นไป</p>
                </div>
              </div>
              <span className="rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] px-2.5 py-0.5 text-xs font-semibold text-[var(--zf-text-2)]">
                พกพาสะดวก
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--zf-text-2)]">
              เหมาะกับคนที่ <strong className="font-semibold text-[var(--zf-text)]">ไม่มีคอมพิวเตอร์หรืออยากทำคลิปจากมือถือทุกที่</strong> สร้างคลิปพากย์ไทย รูปโฆษณา และโพสต์ 6 ช่องทางจบในเครื่องเดียว
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
              <a href="#download-android" className="text-[var(--zf-orange-text)] underline underline-offset-4">
                ดาวน์โหลด Android ฟรี 3 วัน ↓
              </a>
            </div>
          </div>
        </div>

        {/* Mobile stacked comparison */}
        <div className="mt-6 space-y-3 md:hidden">
          {COMPARE_ROWS.map((row) => (
            <div key={row.topic} className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-bg)] p-4">
              <p className="text-sm font-bold text-[var(--zf-text)]">{row.topic}</p>
              <dl className="mt-2.5 space-y-2 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[var(--zf-orange-text)]">คอม Windows</dt>
                  <dd className="mt-0.5 text-[var(--zf-text-2)]">{row.windows}</dd>
                </div>
                <div className="border-t border-[var(--zf-line)] pt-2">
                  <dt className="text-xs font-semibold text-[var(--zf-text)]">มือถือ Android</dt>
                  <dd className="mt-0.5 text-[var(--zf-text-2)]">{row.android}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Desktop 3-column comparison table */}
        <div className="mt-6 hidden overflow-hidden rounded-[20px] border border-[var(--zf-line)] bg-[var(--zf-bg)] md:block">
          <table className="w-full text-left text-base">
            <thead className="bg-[var(--zf-surface)] text-sm text-[var(--zf-text-2)]">
              <tr className="border-b border-[var(--zf-line)]">
                <th className="w-[24%] px-6 py-4 font-semibold">หัวข้อเปรียบเทียบ</th>
                <th className="w-[38%] px-6 py-4 font-semibold text-[var(--zf-orange-text)]">
                  <span className="inline-flex items-center gap-2">
                    <Icon name="computer" className="h-4 w-4" />
                    โปรแกรมคอม Windows ({INSTALLER_VERSION})
                  </span>
                </th>
                <th className="w-[38%] px-6 py-4 font-semibold text-[var(--zf-text)]">
                  <span className="inline-flex items-center gap-2">
                    <Icon name="phone" className="h-4 w-4" />
                    แอปมือถือ Android ({ANDROID_VERSION})
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--zf-line)]">
              {COMPARE_ROWS.map((row) => (
                <tr key={row.topic} className="align-top">
                  <td className="px-6 py-4 font-semibold text-[var(--zf-text)]">{row.topic}</td>
                  <td className="px-6 py-4 text-[var(--zf-text-2)]">
                    <span className="flex items-start gap-2">
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-[var(--zf-orange-text)]" />
                      <span>{row.windows}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[var(--zf-text-2)]">
                    <span className="flex items-start gap-2">
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-[var(--zf-ok-text)]" />
                      <span>{row.android}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
