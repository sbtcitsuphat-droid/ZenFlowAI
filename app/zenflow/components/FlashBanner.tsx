"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { PROMO_END_ISO, PROMO_END_LABEL } from "../content";

const TARGET_MS = Date.parse(PROMO_END_ISO);
const DAY_MS = 86_400_000;

function subscribeMinute(onChange: () => void): () => void {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/** Days left, the last day counted as 1; 0 once the promotion has ended. */
function readDaysLeft(): number {
  return Math.max(0, Math.ceil((TARGET_MS - Date.now()) / DAY_MS));
}

/** One slim line under the top edge. It goes away by itself when the promotion ends. */
export function FlashBanner() {
  const daysLeft = useSyncExternalStore<number | null>(subscribeMinute, readDaysLeft, () => null);
  if (daysLeft === 0) return null;

  return (
    <Link
      href="/#promo-zfa100"
      className="block border-b border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-text)] hover:text-[var(--zf-orange-text)]"
    >
      <span className="zf-wrap flex min-h-11 flex-wrap items-center justify-center gap-x-2 py-2 text-center text-sm">
        <span>
          ลูกค้าใหม่ใช้โค้ด <strong className="text-[var(--zf-orange-text)]">ZFA100</strong> ลดเพิ่ม ฿100
        </span>
        <span className="hidden text-[var(--zf-text-2)] md:inline">
          {PROMO_END_LABEL}
          {daysLeft !== null && ` (เหลือ ${daysLeft} วัน)`}
        </span>
        <span className="font-semibold underline underline-offset-4">ดูราคา</span>
      </span>
    </Link>
  );
}
