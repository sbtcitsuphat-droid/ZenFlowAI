"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PROMO_END_ISO, PROMO_END_LABEL, SHOP_URL } from "../content";

const PROMO_CODE = "ZFA100";
const DISMISS_STORAGE_KEY = "zenflow.promo_zfa100_dismissed_until";
const DISMISS_TTL_MS = 24 * 60 * 60 * 1000;
const AUTO_OPEN_DELAY_MS = 1200;
const TARGET_MS = Date.parse(PROMO_END_ISO);

interface CountdownState {
  expired: boolean;
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
}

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
  return {
    expired: false,
    days: Math.floor(totalSec / 86400),
    hours: padTwo(Math.floor((totalSec % 86400) / 3600)),
    minutes: padTwo(Math.floor((totalSec % 3600) / 60)),
    seconds: padTwo(totalSec % 60),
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

function isDismissedRecently(): boolean {
  try {
    const raw = window.localStorage.getItem(DISMISS_STORAGE_KEY);
    if (!raw) return false;
    const until = Number(raw);
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return false;
  }
}

function markDismissedForDay(): void {
  try {
    window.localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now() + DISMISS_TTL_MS));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function PromoPopup() {
  const nowSec = useSyncExternalStore(subscribeSecond, getClientSecond, getServerSecond);
  const mounted = nowSec !== null;
  const countdown = mounted ? calcCountdown(TARGET_MS, nowSec * 1000) : INITIAL_COUNTDOWN;

  const [open, setOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"life" | "3m">("life");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (countdown.expired) return;

    const hash = window.location.hash;
    const skipAuto = Boolean(hash && hash !== "#top" && hash !== "#promo-zfa100");
    if (!skipAuto && !isDismissedRecently()) {
      const timer = window.setTimeout(() => {
        setOpen(true);
      }, AUTO_OPEN_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [countdown.expired]);

  useEffect(() => {
    const onOpenEvent = () => setOpen(true);
    window.addEventListener("zenflow:open-promo", onOpenEvent);
    return () => window.removeEventListener("zenflow:open-promo", onOpenEvent);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        markDismissedForDay();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!mounted || countdown.expired) {
    return null;
  }

  function handleDismiss() {
    markDismissedForDay();
    setOpen(false);
  }

  function handleCopyCode() {
    navigator.clipboard?.writeText(PROMO_CODE).catch(() => {});
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  }

  const checkoutHref = `${SHOP_URL}/buy?plan=${selectedPlan}&promo=${PROMO_CODE}`;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="เปิดหน้าต่างรับคูปองส่วนลด ZFA100"
          className="fixed bottom-4 left-4 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-[#f6d58e]/45 bg-[#120f0d]/95 px-3.5 text-xs font-bold text-[#f6d58e] shadow-[0_14px_34px_rgba(0,0,0,0.7),0_0_24px_rgba(255,107,0,0.25)] backdrop-blur-md transition-transform hover:scale-105 sm:bottom-6 sm:left-6 sm:px-4"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff9e00] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f6d58e]" />
          </span>
          <span className="hidden sm:inline">สิทธิพิเศษลด ฿100</span>
          <span className="sm:hidden">ลด ฿100</span>
          <code className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[11px] font-black text-white">
            {PROMO_CODE}
          </code>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="promo-popup-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleDismiss();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-xl sm:p-6"
        >
          <div className="zf-flagship-modal relative my-auto w-full max-w-[490px] overflow-hidden rounded-[30px] p-5 text-[#f4f6f9] sm:p-7">
            <div aria-hidden="true" className="zf-noise-layer pointer-events-none absolute inset-0" />

            {/* Subtle top orbital light arc */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[520px] -translate-x-1/2 opacity-40"
              viewBox="0 0 520 200"
              fill="none"
            >
              <ellipse cx="260" cy="40" rx="220" ry="70" stroke="url(#zfPopupArcGrad)" strokeWidth="1" />
              <defs>
                <linearGradient id="zfPopupArcGrad" x1="40" y1="40" x2="480" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f6d58e" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#f6d58e" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#ff6b00" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Minimal Close Button */}
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="ปิดหน้าต่างสิทธิพิเศษ"
              className="absolute right-4 top-4 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-semibold text-[#9aa3b2] transition-all hover:border-[#f6d58e]/50 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>

            <div className="relative z-10 space-y-4">
              {/* Top Kicker + Glass Countdown */}
              <div className="flex flex-wrap items-center justify-between gap-2 pr-9">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f6d58e]/30 bg-[#f6d58e]/[0.08] px-3 py-1 text-[11px] font-bold text-[#f6d58e]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
                  เฉพาะลูกค้าใหม่ PC
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[11px] font-semibold tabular-nums text-[#cbd5e1]">
                  <span>สิ้นสุดใน</span>
                  <span className="text-[#f6d58e]">
                    {countdown.days} วัน {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                  </span>
                </span>
              </div>

              {/* Headline */}
              <div>
                <h2
                  id="promo-popup-title"
                  className="text-2xl font-extrabold leading-[1.22] tracking-tight text-white sm:text-[28px]"
                >
                  ปลดล็อกสิทธิ์ลดเพิ่ม <span className="zf-champagne-text">฿100 ทันที</span>
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9aa3b2]">
                  เลือกแพ็กเกจด้านล่างเพื่อใช้โค้ด{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#f6d58e]">
                    {PROMO_CODE}
                  </code>{" "}
                  อัตโนมัติในหน้าชำระเงิน Stripe (รองรับ QR พร้อมเพย์และบัตร · {PROMO_END_LABEL})
                </p>
              </div>

              {/* Two Luminous Glass Package Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="เลือกแพ็กเกจ">
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedPlan === "life"}
                  onClick={() => setSelectedPlan("life")}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    selectedPlan === "life"
                      ? "border-[#f6d58e]/65 bg-[linear-gradient(145deg,rgba(246,211,139,0.14),rgba(255,107,0,0.06))] shadow-[0_10px_30px_-10px_rgba(255,136,0,0.28),inset_0_1px_0_rgba(255,240,200,0.2)]"
                      : "border-white/10 bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/25 hover:bg-white/[0.045]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">ขายขาด (ตลอดชีพ)</span>
                    <span className="rounded-full bg-gradient-to-r from-[#fde3ab] to-[#ff9e2c] px-2 py-0.5 text-[10px] font-black text-[#09090b]">
                      แนะนำ
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-1.5">
                    <span className="zf-champagne-text text-[28px] font-black leading-none tracking-tight">฿899</span>
                    <del className="text-xs text-[#646d7d]">฿999</del>
                    <del className="text-[11px] text-[#525866]">฿1,490</del>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#fed7aa]">
                    <span>ประหยัดรวม ฿591 · อัปเดตฟรี</span>
                    <span
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 rounded-full transition-all ${
                        selectedPlan === "life"
                          ? "border-[5px] border-[#f6d58e] bg-[#09090b] shadow-[0_0_10px_rgba(246,213,142,0.5)]"
                          : "border border-white/25 bg-transparent"
                      }`}
                    />
                  </div>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedPlan === "3m"}
                  onClick={() => setSelectedPlan("3m")}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    selectedPlan === "3m"
                      ? "border-emerald-400/60 bg-[linear-gradient(145deg,rgba(52,211,153,0.14),rgba(16,185,129,0.05))] shadow-[0_10px_30px_-10px_rgba(16,185,129,0.25),inset_0_1px_0_rgba(167,243,208,0.2)]"
                      : "border-white/10 bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/25 hover:bg-white/[0.045]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#e2e8f0]">แพ็ก PC 3 เดือน</span>
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-[#4ade80]">
                      ลด ฿100
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-1.5">
                    <span className="text-[28px] font-black leading-none tracking-tight text-white">฿290</span>
                    <del className="text-xs text-[#646d7d]">฿390</del>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#9aa3b2]">
                    <span>เท่า 1 เดือน ใช้ยาว 3 เดือน</span>
                    <span
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 rounded-full transition-all ${
                        selectedPlan === "3m"
                          ? "border-[5px] border-[#4ade80] bg-[#09090b] shadow-[0_0_10px_rgba(74,222,128,0.45)]"
                          : "border border-white/25 bg-transparent"
                      }`}
                    />
                  </div>
                </button>
              </div>

              {/* Compact Code Strip */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#f6d58e]/30 bg-white/[0.03] px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs text-[#9aa3b2]">โค้ดส่วนลดอัตโนมัติ</span>
                  <code className="zf-champagne-text font-mono text-base font-black tracking-[0.18em]">
                    {PROMO_CODE}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="cursor-pointer rounded-xl border border-[#f6d58e]/35 bg-[#f6d58e]/10 px-3 py-1 text-xs font-bold text-[#f6d58e] transition-colors hover:bg-[#f6d58e]/20 hover:text-white"
                >
                  {copied ? "คัดลอกแล้ว ✓" : "คัดลอกโค้ด"}
                </button>
              </div>

              {/* Primary Luminous CTA + Sub-actions */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={checkoutHref}
                  rel="noopener noreferrer"
                  className="zf-luxury-cta inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 text-sm font-black no-underline"
                >
                  <span>
                    {selectedPlan === "life"
                      ? "ใช้สิทธิ์ลด ฿100 · ซื้อตลอดชีพ ฿899"
                      : "ใช้สิทธิ์ลด ฿100 · ซื้อ 3 เดือน ฿290"}
                  </span>
                  <span aria-hidden="true">→</span>
                </a>

                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#646d7d]">
                  <span>รับ Key ทันที · ย้ายเครื่องเองได้ 2 ครั้ง/30 วัน</span>
                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="cursor-pointer font-medium text-[#9aa3b2] underline underline-offset-4 hover:text-white"
                  >
                    ดูเว็บต่อก่อน
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
