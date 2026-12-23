"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { PROMO_END_ISO, PROMO_END_LABEL } from "../content";

interface CountdownState {
  expired: boolean;
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
}

const TARGET_MS = Date.parse(PROMO_END_ISO);

const INITIAL_COUNTDOWN: CountdownState = {
  expired: false,
  days: 0,
  hours: "--",
  minutes: "--",
  seconds: "--",
};

function padTwo(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}

function calcCountdown(targetMs: number, nowMs: number): CountdownState {
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0 || !Number.isFinite(diffMs)) {
    return { expired: true, days: 0, hours: "00", minutes: "00", seconds: "00" };
  }
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    expired: false,
    days,
    hours: padTwo(hours),
    minutes: padTwo(minutes),
    seconds: padTwo(seconds),
  };
}

function subscribeSecond(onStoreChange: () => void): () => void {
  const timer = setInterval(onStoreChange, 1000);
  return () => clearInterval(timer);
}

function getClientSecond(): number {
  return Math.floor(Date.now() / 1000);
}

function getServerSecond(): number | null {
  return null;
}

export function FlashBanner() {
  const nowSec = useSyncExternalStore(subscribeSecond, getClientSecond, getServerSecond);
  const mounted = nowSec !== null;
  const countdown = mounted ? calcCountdown(TARGET_MS, nowSec * 1000) : INITIAL_COUNTDOWN;

  if (mounted && countdown.expired) {
    return null;
  }

  return (
    <div className="zf-stage relative z-40 overflow-hidden border-b border-[#ff8c2b]/30 bg-[linear-gradient(90deg,#0b0908_0%,#191009_30%,#241409_50%,#191009_70%,#0b0908_100%)] px-3 py-2 text-[var(--zf-text)] shadow-[0_8px_28px_rgba(0,0,0,0.45)] sm:px-4 sm:py-2.5">
      {/* Subtle amber center glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_120%_at_50%_50%,rgba(255,107,0,0.18),transparent_70%)]"
      />
      {/* Top hairline highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffb347]/50 to-transparent"
      />

      <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm">
        {/* New customer ZFA100 highlight badge */}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff9e2c]/55 bg-gradient-to-r from-[#ff6b00]/25 to-[#ffb347]/15 px-3 py-0.5 text-[11px] font-extrabold tracking-wide text-[#ffd089] shadow-[0_0_18px_rgba(255,107,0,0.28)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
          โปรลูกค้าใหม่ PC &amp; Android · โค้ด <code className="font-mono font-black text-white">ZFA100</code>
        </span>

        {/* Core offer */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="font-semibold text-white">ลดเพิ่ม ฿100</span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
            <span>3 เดือน</span>
            <strong className="text-white">฿290</strong>
          </span>
          <span className="inline-flex items-baseline gap-1.5">
            <span className="text-xs font-medium text-[var(--zf-silver)]">ตลอดชีพ</span>
            <strong className="bg-gradient-to-r from-[#fff3dc] via-[#ffd089] to-[#ff8c1a] bg-clip-text text-base font-black tracking-tight text-transparent sm:text-lg">
              ฿899
            </strong>
            <span className="text-xs font-medium text-[#8a8a96] line-through">฿1,490</span>
          </span>
          <span className="hidden text-xs font-semibold text-[#d4b08c] md:inline">
            · {PROMO_END_LABEL}
          </span>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-medium text-[#a1a1aa]">สิ้นสุดใน</span>
          <div className="flex items-center gap-1 font-mono text-[11px] font-bold tabular-nums text-[#fff5e6] sm:text-xs">
            <span className="inline-flex min-w-[3.1rem] items-center justify-center rounded-md border border-[#ff8c2b]/30 bg-[#15110e]/90 px-1.5 py-0.5 shadow-inner">
              {mounted ? `${countdown.days} วัน` : "-- วัน"}
            </span>
            <span className="inline-flex min-w-[1.85rem] items-center justify-center rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 shadow-inner">
              {countdown.hours}
            </span>
            <span className="text-[#ff9e2c]/80">:</span>
            <span className="inline-flex min-w-[1.85rem] items-center justify-center rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 shadow-inner">
              {countdown.minutes}
            </span>
            <span className="text-[#ff9e2c]/80">:</span>
            <span className="inline-flex min-w-[1.85rem] items-center justify-center rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 shadow-inner">
              {countdown.seconds}
            </span>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/#promo-zfa100"
          className="group inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff9e1b] px-3.5 py-1 text-xs font-extrabold text-[#09090b] shadow-[0_0_20px_rgba(255,107,0,0.48)] transition-all hover:scale-[1.03] hover:brightness-110"
        >
          <span>รับโปร ZFA100</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
