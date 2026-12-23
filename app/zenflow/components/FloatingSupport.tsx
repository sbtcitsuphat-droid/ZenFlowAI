"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FACEBOOK_PAGE_URL, LINE_SUPPORT_URL } from "../content";
import { Icon } from "./Icon";

export function FloatingSupport() {
  // The manual has its own chapter bar at the bottom on phones and tablets.
  const onManual = (usePathname() || "/").startsWith("/manual");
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
    <div ref={wrapRef} className={`fixed right-4 z-40 sm:right-6 ${onManual ? "bottom-24 lg:bottom-6" : "bottom-4 sm:bottom-6"}`}>
      {open && (
        <div
          role="dialog"
          aria-label="เมนูลัดช่วยเหลือและสอบถาม"
          className="mb-3 w-72 rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)]/95 p-4 shadow-[0_18px_48px_rgba(0,0,0,calc(0.75*var(--zf-shade)))] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--zf-line)] pb-2.5">
            <div>
              <p className="text-xs font-extrabold text-[var(--zf-text)]">ทีมงาน ZenFlowAI</p>
              <p className="text-xs text-[var(--zf-text-3)]">สอบถามการใช้งาน / ช่วยเลือกแพ็กเกจ</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="ปิดกล่องช่วยเหลือ"
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--zf-line-strong)] text-xs text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
            >
              <Icon name="close" />
            </button>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <a
              href={LINE_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl bg-[#06c755] min-h-11 px-3.5 py-2.5 font-bold text-[#06210f] shadow-sm hover:brightness-105"
            >
              <span>ทักแชท LINE @845lmspf</span>
            </a>

            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl bg-[#1467d3] min-h-11 px-3.5 py-2.5 font-bold text-white shadow-sm hover:brightness-105"
            >
              <span>เพจ Facebook ทางการ</span>
            </a>

            <Link
              href="/key"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] min-h-11 px-3.5 py-2.5 font-semibold text-[var(--zf-text)] hover:border-[var(--zf-orange-line)]"
            >
              <span>เช็กสถานะคีย์ / กู้คีย์หาย</span>
            </Link>

            <Link
              href="/manual"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)]/70 min-h-11 px-3.5 py-2 text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
            >
              <span>คู่มือ 71 หน้า &amp; วิดีโอ 9 บท</span>
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="ถามแอดมินหรือขอความช่วยเหลือ"
        className="inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] px-3 text-sm font-semibold text-[var(--zf-text)] shadow-lg hover:border-[var(--zf-orange-line)] sm:px-4"
      >
        <Icon name="chat" />
        <span className="hidden sm:inline">ถามแอดมิน</span>
      </button>
    </div>
  );
}
