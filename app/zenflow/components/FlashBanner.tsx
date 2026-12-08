"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface CountdownState {
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
}

const DEFAULT_COUNTDOWN: CountdownState = {
  days: 28,
  hours: "01",
  minutes: "54",
  seconds: "20",
};

function padTwo(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}

function calcCountdown(targetMs: number): CountdownState {
  const totalSec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    days,
    hours: padTwo(hours),
    minutes: padTwo(minutes),
    seconds: padTwo(seconds),
  };
}

export function FlashBanner() {
  const [countdown, setCountdown] = useState<CountdownState>(DEFAULT_COUNTDOWN);

  useEffect(() => {
    const durationMs = ((28 * 24 + 1) * 3600 + 54 * 60 + 20) * 1000;
    const targetMs = Date.now() + durationMs;
    const timer = setInterval(() => {
      setCountdown(calcCountdown(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative z-40 border-b border-[#ffd18a]/30 bg-gradient-to-r from-[var(--zf-orange-lo)] via-[var(--zf-orange)] to-[var(--zf-orange-hi)] px-4 py-2.5 text-[#09090b] shadow-[0_6px_24px_rgba(255,107,0,0.28)]">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-semibold sm:text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090b] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-[#ff9e00]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff6b00]" />
          FLASH SALE · ลด 33%
        </span>

        <span className="flex flex-wrap items-center justify-center gap-x-1.5">
          <span>แพ็กเกจขายขาดตลอดชีพ</span>
          <strong className="rounded-md bg-[#09090b]/12 px-1.5 py-0.5 text-sm font-black tracking-tight sm:text-base">
            โปรตอนนี้ ฿999
          </strong>
          <span className="font-bold opacity-85">
            จากปกติ <span className="line-through">฿1,490</span>
          </span>
          <span className="hidden rounded-full bg-[#09090b]/12 px-2 py-0.5 text-[11px] font-extrabold sm:inline">
            ประหยัดทันที ฿491
          </span>
        </span>

        <div className="flex items-center gap-1.5">
          <span className="opacity-85">เหลือเวลา</span>
          <div className="flex items-center gap-1 font-mono text-xs font-bold text-[var(--zf-text)]">
            {countdown.days > 0 && (
              <span className="rounded-md bg-[#09090b]/85 px-2 py-0.5">
                {countdown.days} วัน
              </span>
            )}
            <span className="rounded-md bg-[#09090b]/85 px-1.5 py-0.5">{countdown.hours}</span>
            <span className="text-[#09090b]">:</span>
            <span className="rounded-md bg-[#09090b]/85 px-1.5 py-0.5">{countdown.minutes}</span>
            <span className="text-[#09090b]">:</span>
            <span className="rounded-md bg-[#09090b]/85 px-1.5 py-0.5">{countdown.seconds}</span>
          </div>
        </div>

        <Link
          href="/#pricing"
          className="inline-flex items-center gap-1 rounded-full bg-[#09090b] px-3 py-1 text-xs font-extrabold text-[var(--zf-orange-hi)] shadow-sm transition-transform hover:scale-105"
        >
          <span>รับโปร ฿999</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
