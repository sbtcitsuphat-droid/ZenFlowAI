"use client";

import Link from "next/link";
import { CHRISTMAS_THEME_ENABLED, PROMO_END_ISO, PROMO_END_LABEL } from "../content";
import { usePromoDaysLeft } from "./usePromoDaysLeft";

/** One slim line under the top edge. It goes away by itself when the promotion ends. */
export function FlashBanner() {
  const daysLeft = usePromoDaysLeft(PROMO_END_ISO);
  if (daysLeft === 0) return null;

  return (
    <Link
      href="/#promo-zfa100"
      className={
        CHRISTMAS_THEME_ENABLED
          ? "zf-festive-banner block border-b border-white/15 hover:brightness-110"
          : "block border-b border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-text)] hover:text-[var(--zf-orange-text)]"
      }
    >
      <span className="zf-wrap flex min-h-11 flex-wrap items-center justify-center gap-x-2 py-2 text-center text-sm font-medium">
        <span>
          {CHRISTMAS_THEME_ENABLED && <span aria-hidden="true">🎄 </span>}
          โปรคริสต์มาส &amp; ส่งท้ายปี · ลูกค้าใหม่ใช้โค้ด{" "}
          <strong className={CHRISTMAS_THEME_ENABLED ? "rounded bg-black/25 px-1.5 py-0.5 font-mono text-[#fef08a]" : "text-[var(--zf-orange-text)]"}>
            ZFA100
          </strong>{" "}
          ลดเพิ่ม ฿100
        </span>
        <span className={CHRISTMAS_THEME_ENABLED ? "hidden text-white/90 md:inline" : "hidden text-[var(--zf-text-2)] md:inline"}>
          {PROMO_END_LABEL}
          {daysLeft !== null && ` (เหลือ ${daysLeft} วัน)`}
        </span>
        <span className="font-bold underline underline-offset-4">ดูโปรส่วนลด</span>
      </span>
    </Link>
  );
}
