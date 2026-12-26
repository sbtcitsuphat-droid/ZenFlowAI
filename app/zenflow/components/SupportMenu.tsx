"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FACEBOOK_PAGE_URL, LINE_SUPPORT_URL } from "../content";
import { Icon } from "./Icon";

/**
 * "header" sits in the top bar on wide screens. "floating" is for phones and tablets: it stays away while the
 * visitor reads downwards and at the top of the page, so it never rests on a clip or a button.
 */
export function SupportMenu({ placement }: { placement: "header" | "floating" }) {
  const inHeader = placement === "header";
  // The manual has its own chapter bar at the bottom on phones and tablets.
  const onManual = (usePathname() || "/").startsWith("/manual");
  const [open, setOpen] = useState(false);
  const [scrolledBack, setScrolledBack] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inHeader) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 12) return;
      setScrolledBack(y < lastY && y > 600);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [inHeader]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={
        inHeader
          ? "relative hidden lg:block"
          : `fixed right-4 z-40 flex flex-col items-end sm:right-6 lg:hidden ${onManual ? "bottom-24" : "bottom-4 sm:bottom-6"} ${
              open || scrolledBack ? "" : "invisible"
            }`
      }
    >
      {open && (
        <div
          role="dialog"
          aria-label="เมนูลัดช่วยเหลือและสอบถาม"
          className={`${inHeader ? "absolute right-0 top-full z-50 mt-2" : "mb-3"} w-72 rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] p-4 shadow-[0_18px_48px_rgba(0,0,0,calc(0.75*var(--zf-shade)))]`}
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
              <span>คู่มือ 82 หน้า &amp; วิดีโอสอน</span>
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="ช่วยเหลือและติดต่อทีมงาน"
        className={`inline-flex cursor-pointer items-center justify-center gap-2 border border-[var(--zf-line-strong)] text-[var(--zf-text)] hover:border-[var(--zf-orange-line)] ${
          inHeader
            ? "h-11 min-w-11 whitespace-nowrap rounded-[10px] px-3 text-base font-medium"
            : "h-12 min-w-12 rounded-xl bg-[var(--zf-surface)] px-3 text-sm font-semibold shadow-lg sm:px-4"
        }`}
      >
        <Icon name="chat" />
        <span className={inHeader ? "hidden xl:inline" : "hidden sm:inline"}>ช่วยเหลือ</span>
      </button>
    </div>
  );
}
