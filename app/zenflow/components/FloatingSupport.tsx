"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FACEBOOK_PAGE_URL, LINE_SUPPORT_URL } from "../content";

export function FloatingSupport() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="เมนูลัดช่วยเหลือและสอบถาม"
          className="mb-3 w-72 rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)]/95 p-4 shadow-[0_18px_48px_rgba(0,0,0,calc(0.75*var(--zf-shade)))] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--zf-line)] pb-2.5">
            <div>
              <p className="text-xs font-extrabold text-[var(--zf-text)]">ทีมงาน ZenFlowAI</p>
              <p className="text-[11px] text-[var(--zf-text-3)]">สอบถามการใช้งาน / ช่วยเลือกแพ็กเกจ</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="ปิดกล่องช่วยเหลือ"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--zf-line-strong)] text-xs text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
            >
              ✕
            </button>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <a
              href={LINE_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl bg-[#06c755] px-3.5 py-2.5 font-extrabold text-white shadow-sm hover:brightness-105"
            >
              <span>ทักแชท LINE @845lmspf</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl bg-[#1877f2] px-3.5 py-2.5 font-extrabold text-white shadow-sm hover:brightness-105"
            >
              <span>เพจ Facebook ทางการ</span>
              <span aria-hidden="true">↗</span>
            </a>

            <Link
              href="/key"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-3.5 py-2.5 font-semibold text-[var(--zf-text)] hover:border-[var(--zf-orange-line)]"
            >
              <span>เช็กสถานะคีย์ / กู้คีย์หาย</span>
              <span aria-hidden="true" className="text-[var(--zf-orange-text)]">→</span>
            </Link>

            <Link
              href="/#pricing"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3.5 py-2.5 font-semibold text-[var(--zf-orange-text)] hover:bg-[var(--zf-orange)] hover:text-[#09090b]"
            >
              <span>โปรขายขาด ฿999 (ลด 33%)</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/manual"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)]/70 px-3.5 py-2 text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
            >
              <span>คู่มือ 71 หน้า &amp; วิดีโอ 9 บท</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="สอบถามหรือขอความช่วยเหลือ"
        className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-surface)]/95 px-4 text-xs font-extrabold text-[var(--zf-text)] shadow-[0_10px_30px_rgba(0,0,0,calc(0.65*var(--zf-shade))),0_0_20px_rgba(255,107,0,0.22)] backdrop-blur-md transition-transform hover:scale-105"
      >
        <span className="h-2 w-2 rounded-full bg-[#06c755] shadow-[0_0_8px_#06c755]" />
        <span>ถามแอดมิน / เช็กคีย์</span>
      </button>
    </div>
  );
}
