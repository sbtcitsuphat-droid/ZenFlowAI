"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { assetUrl, LINE_SUPPORT_URL } from "../content";

interface GuideShot {
  step: string;
  caption: string;
  src: string;
  alt: string;
}

const STEP1_SHOTS: GuideShot[] = [
  {
    step: "1.1",
    caption: "แตะรูปโปรไฟล์มุมขวาบน",
    src: "/mobile/playprotect/step1_profile.jpg",
    alt: "หน้า Google Play Store แตะรูปโปรไฟล์มุมขวาบน",
  },
  {
    step: "1.2",
    caption: "แตะ Play Protect",
    src: "/mobile/playprotect/step2_menu.jpg",
    alt: "เมนูบัญชี Google Play แตะ Play Protect",
  },
  {
    step: "1.3",
    caption: "แตะรูปเฟือง (การตั้งค่า) มุมขวาบน",
    src: "/mobile/playprotect/step3_gear.jpg",
    alt: "หน้า Play Protect แตะไอคอนฟันเฟืองมุมขวาบน",
  },
  {
    step: "1.4",
    caption: "แตะสวิตช์ “สแกนแอปด้วย Play Protect” ที่เปิดอยู่",
    src: "/mobile/playprotect/step4_toggle_on.jpg",
    alt: "การตั้งค่า Play Protect สวิตช์สแกนแอปเปิดอยู่",
  },
  {
    step: "1.5",
    caption: "แตะ “หยุดชั่วคราว”",
    src: "/mobile/playprotect/step5_pause_confirm.jpg",
    alt: "หน้าต่างยืนยัน แตะปุ่มหยุดชั่วคราว",
  },
  {
    step: "1.6",
    caption: "สวิตช์ปิดแล้ว และจะเปิดกลับเองอัตโนมัติในวันพรุ่งนี้",
    src: "/mobile/playprotect/step6_paused_state.jpg",
    alt: "สถานะการสแกนแอปหยุดชั่วคราวและจะเปิดอีกครั้งในวันพรุ่งนี้",
  },
];

const STEP2_SHOT: GuideShot = {
  step: "2",
  caption: "เปิดไฟล์ ZenFlowAI .apk แล้วแตะ “ติดตั้ง” (ไอคอนต้องเป็นโลโก้ ZenFlowAI สีส้ม)",
  src: "/mobile/playprotect/step7_install_prompt.jpg",
  alt: "หน้าต่างติดตั้งไฟล์ ZenFlowAI APK แสดงโลโก้ ZenFlowAI สีส้ม",
};

export function AndroidPlayProtectGuide() {
  const [zoomed, setZoomed] = useState<GuideShot | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  return (
    <>
      <details className="mx-auto mt-6 max-w-3xl rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-bg)]/85 px-4 py-3.5 text-left sm:px-6">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-[var(--zf-silver)] sm:text-sm">
          <span>
            🛡️ วิธีติดตั้งแอป ZenFlowAI บนมือถือ เมื่อ Play Protect บล็อก (พร้อมภาพประกอบทีละขั้น)
          </span>
          <span className="shrink-0 text-[var(--zf-orange-hi)]">ดูวิธีแก้ ▾</span>
        </summary>

        <div className="mt-4 space-y-5 border-t border-[var(--zf-line)] pt-4 text-xs leading-relaxed text-[var(--zf-text-2)] sm:text-sm">
          {/* Why Play Protect blocks */}
          <div className="rounded-xl border border-[var(--zf-orange-line)]/50 bg-[var(--zf-orange-soft)]/40 p-3.5 text-xs leading-relaxed text-[var(--zf-text)]">
            <p className="font-bold text-[var(--zf-orange-hi)]">
              ถ้าติดตั้งแล้วขึ้น “แอปถูกบล็อกเพื่อปกป้องอุปกรณ์ของคุณ” ที่มีแค่ปุ่ม “รับทราบ”
            </p>
            <p className="mt-1 text-[var(--zf-text-2)]">
              <strong className="text-[var(--zf-text)]">สาเหตุ:</strong> แอป ZenFlowAI ต้องขอสิทธิ์{" "}
              <strong className="text-[var(--zf-text)]">“การช่วยเหลือพิเศษ” (Accessibility)</strong>{" "}
              เพื่อกรอกโพสต์ให้อัตโนมัติ ระบบป้องกันของ Google จึงบล็อกการติดตั้งไฟล์ที่โหลดจากเว็บหรือ LINE ไว้ก่อน{" "}
              <strong className="text-[var(--zf-text)]">แอปไม่ได้เป็นอันตราย</strong>
            </p>
          </div>

          {/* Before starting */}
          <div>
            <h4 className="font-bold text-[var(--zf-text)]">ก่อนเริ่ม</h4>
            <ul className="mt-1.5 list-disc space-y-1 pl-5">
              <li>
                โหลดแอปจากลิงก์ทางการของ ZenFlowAI เท่านั้น แอปของจริงมีไอคอนโลโก้{" "}
                <strong className="text-[var(--zf-orange-hi)]">ZenFlowAI สีส้ม</strong>{" "}
                ถ้าเห็นไอคอนเป็นหุ่น Android สีเขียวหรือสีฟ้า แปลว่าไม่ใช่ไฟล์ของเรา ให้ลบทิ้ง
              </li>
              <li>
                ถ้าเคยติดตั้งไม่สำเร็จ ให้ลบไฟล์ <span className="font-mono text-[var(--zf-silver)]">.apk</span>{" "}
                เก่าในโฟลเดอร์ <strong className="text-[var(--zf-text)]">ดาวน์โหลด</strong> ก่อน
              </li>
            </ul>
          </div>

          {/* Step 1: Pause Play Protect */}
          <div>
            <h4 className="font-bold text-[var(--zf-text)]">
              ขั้นที่ 1: หยุดการสแกนของ Play Protect ชั่วคราว
            </h4>
            <ol className="mt-1.5 list-decimal space-y-1 pl-5">
              <li>เปิดแอป <strong className="text-[var(--zf-text)]">Google Play Store</strong></li>
              <li>แตะ <strong className="text-[var(--zf-text)]">รูปโปรไฟล์</strong> มุมขวาบน</li>
              <li>แตะ <strong className="text-[var(--zf-text)]">Play Protect</strong></li>
              <li>แตะ <strong className="text-[var(--zf-text)]">ฟันเฟือง (การตั้งค่า)</strong> มุมขวาบน</li>
              <li>
                แตะสวิตช์ <strong className="text-[var(--zf-text)]">“สแกนแอปด้วย Play Protect”</strong> ที่เปิดอยู่
                แล้วกด <strong className="text-[var(--zf-orange-hi)]">หยุดชั่วคราว</strong>{" "}
                (การสแกนจะเปิดกลับเองอัตโนมัติในวันพรุ่งนี้)
              </li>
            </ol>

            <p className="mt-3 text-[11px] text-[var(--zf-text-3)]">
              ภาพตัวอย่างทีละขั้น (จาก Samsung Galaxy A20s หน้าจอแต่ละรุ่นอาจต่างกันเล็กน้อย · แตะที่ภาพเพื่อขยาย)
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {STEP1_SHOTS.map((shot) => (
                <button
                  key={shot.step}
                  type="button"
                  onClick={() => setZoomed(shot)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] text-left transition-colors hover:border-[var(--zf-orange-line)]"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-black/40">
                    <Image
                      src={assetUrl(shot.src)}
                      alt={shot.alt}
                      width={540}
                      height={1170}
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-2.5">
                    <span className="inline-block rounded bg-[var(--zf-orange-soft)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--zf-orange-hi)]">
                      ขั้น {shot.step}
                    </span>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--zf-text-2)]">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Install APK */}
          <div className="grid gap-4 rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)]/70 p-4 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-8">
              <h4 className="font-bold text-[var(--zf-text)]">ขั้นที่ 2: ติดตั้งแอป</h4>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5">
                <li>
                  เปิดไฟล์ <span className="font-mono text-[var(--zf-silver)]">ZenFlowAI .apk</span> ที่โหลดมา
                  (จากแถบแจ้งเตือน หรือแอป ไฟล์ของฉัน / ดาวน์โหลด)
                </li>
                <li>
                  ถ้ามือถือถามเรื่อง “ติดตั้งแอปที่ไม่รู้จัก” ให้แตะ{" "}
                  <strong className="text-[var(--zf-text)]">การตั้งค่า</strong> แล้วเปิด{" "}
                  <strong className="text-[var(--zf-text)]">อนุญาตจากแหล่งที่มานี้</strong> จากนั้นกดย้อนกลับ
                </li>
                <li>
                  กด <strong className="text-[var(--zf-text)]">ติดตั้ง</strong> รอจนขึ้นว่าติดตั้งแล้ว
                </li>
                <li>
                  ถ้าขึ้นหน้า “นักพัฒนาแอปที่ไม่ได้รับการยืนยัน” ให้กด{" "}
                  <strong className="text-[var(--zf-orange-hi)]">ติดตั้งต่อไป</strong>
                </li>
              </ol>
              <p className="mt-2 text-[11px] text-[var(--zf-text-3)]">
                หมายเหตุ: ไอคอนในหน้าต่างติดตั้งต้องเป็นโลโก้ ZenFlowAI สีส้ม (ถ้าติดตั้งครั้งแรก ข้อความในหน้าต่างอาจต่างจากภาพตัวอย่างเล็กน้อย)
              </p>
            </div>
            <div className="mx-auto w-40 sm:col-span-4 sm:w-full sm:max-w-[170px]">
              <button
                type="button"
                onClick={() => setZoomed(STEP2_SHOT)}
                className="group block w-full overflow-hidden rounded-xl border border-[var(--zf-line)] bg-black/40 transition-colors hover:border-[var(--zf-orange-line)]"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden">
                  <Image
                    src={assetUrl(STEP2_SHOT.src)}
                    alt={STEP2_SHOT.alt}
                    width={540}
                    height={1170}
                    className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="bg-[var(--zf-surface)] px-2 py-1.5 text-center text-[10px] font-semibold text-[var(--zf-orange-hi)]">
                  แตะเพื่อดูภาพขยาย
                </div>
              </button>
            </div>
          </div>

          {/* Step 3 & Step 4 */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)]/50 p-4">
              <h4 className="font-bold text-[var(--zf-text)]">
                ขั้นที่ 3: เปิดการสแกนกลับ (ถ้าไม่อยากรอถึงพรุ่งนี้)
              </h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>กลับไปที่ Play Store → รูปโปรไฟล์ → Play Protect → ฟันเฟือง</li>
                <li>เปิดสวิตช์ “สแกนแอปด้วย Play Protect” กลับเหมือนเดิม</li>
              </ol>
              <p className="mt-2 text-[11px] text-[var(--zf-text-3)]">
                ถ้าภายหลัง Play Protect แจ้งเตือนเรื่องแอป ZenFlowAI ให้เลือก <strong className="text-[var(--zf-text)]">เก็บแอปไว้</strong> (ไม่ต้องถอนการติดตั้ง)
              </p>
            </div>

            <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)]/50 p-4">
              <h4 className="font-bold text-[var(--zf-text)]">ขั้นที่ 4: เริ่มใช้แอป</h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>
                  เปิดแอป ZenFlowAI แล้วกด <strong className="text-[var(--zf-text)]">ทดลองใช้ฟรี 3 วัน</strong>{" "}
                  หรือใส่คีย์แอปมือถือ (คีย์โปรแกรมคอมใช้ในแอปมือถือไม่ได้)
                </li>
                <li>
                  ไปที่ <strong className="text-[var(--zf-text)]">ตั้งค่า → คีย์ AI</strong> วางคีย์ Gemini แล้วกด{" "}
                  <strong className="text-[var(--zf-text)]">ทดสอบคีย์</strong>
                </li>
                <li>
                  ถ้าจะให้แอปกรอกโพสต์อัตโนมัติ ให้เปิดสิทธิ์{" "}
                  <strong className="text-[var(--zf-text)]">การช่วยเหลือพิเศษ</strong> ให้ ZenFlowAI ตามที่แอปบอก
                </li>
              </ol>
            </div>
          </div>

          {/* Help footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)]/40 px-4 py-3 text-xs">
            <span>
              ติดปัญหาติดตั้งไม่ได้? ทักแอดมินพร้อมส่งภาพหน้าจอที่ขึ้นทาง LINE OA{" "}
              <strong className="text-[var(--zf-text)]">@845lmspf</strong>
            </span>
            <a
              href={LINE_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[var(--zf-orange-hi)] underline underline-offset-2 hover:text-[var(--zf-text)]"
            >
              ทักแอดมินทาง LINE ↗
            </a>
          </div>
        </div>
      </details>

      {/* Click-to-zoom screenshot lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.caption}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] max-w-sm flex-col overflow-hidden rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--zf-line)] px-4 py-2.5">
              <span className="text-xs font-bold text-[var(--zf-orange-hi)]">
                ขั้น {zoomed.step}
              </span>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                className="rounded-lg border border-[var(--zf-line)] px-2.5 py-1 text-xs font-semibold text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
              >
                ปิด ✕
              </button>
            </div>
            <div className="overflow-y-auto bg-black/50 p-2">
              <Image
                src={assetUrl(zoomed.src)}
                alt={zoomed.alt}
                width={540}
                height={1170}
                className="mx-auto h-auto max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>
            <p className="border-t border-[var(--zf-line)] px-4 py-2.5 text-center text-xs text-[var(--zf-text)]">
              {zoomed.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
