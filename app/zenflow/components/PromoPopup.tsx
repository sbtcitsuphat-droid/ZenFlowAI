"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { assetUrl, PROMO_END_ISO, PROMO_END_LABEL, SHOP_URL } from "../content";
import { useModalFocusTrap } from "./useModalFocusTrap";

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
  const [copied, setCopied] = useState(false);
  const [platform, setPlatform] = useState<"desktop" | "mobile">("desktop");
  const copyTimerRef = useRef<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(open, modalRef);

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        markDismissedForDay();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="เปิดหน้าต่างรับโปรโมชั่นลูกค้าใหม่ ZFA100"
          className="fixed bottom-[4.75rem] left-4 z-40 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-surface)]/95 px-3.5 text-xs font-extrabold text-[var(--zf-gold-3)] shadow-[0_12px_32px_rgba(0,0,0,calc(0.7*var(--zf-shade))),0_0_24px_rgba(255,107,0,0.28)] backdrop-blur-md transition-transform hover:scale-105 sm:bottom-6 sm:left-6 sm:px-4"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
          <span className="hidden sm:inline">โปรลดเพิ่ม ฿100</span>
          <span className="sm:hidden">ลด ฿100</span>
          <code className="rounded-md border border-[#ff8c2b]/45 bg-[#ff6b00]/15 px-1.5 py-0.5 font-mono text-[11px] font-black text-[var(--zf-gold)]">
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
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-lg sm:p-5"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            className="zf-conic-card zf-popup-enter zf-popup-modal relative my-auto w-full max-w-[660px] overflow-hidden rounded-3xl p-5 text-[var(--zf-soft-7)] shadow-[0_28px_80px_-14px_rgba(255,107,0,0.48)] sm:p-6"
          >
            {/* Ambient radial glow matching #promo-zfa100 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.28)_0%,transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(74,222,128,0.16)_0%,transparent_70%)] blur-2xl"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="ปิดหน้าต่างโปรโมชั่น ZFA100"
              className="absolute right-4 top-4 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--zf-ink)]/15 bg-[var(--zf-sunk)]/50 text-xs font-bold text-[var(--zf-soft-2)] transition-colors hover:border-[#f97316] hover:bg-[var(--zf-sunk)]/80 hover:text-[var(--zf-strong)]"
            >
              ✕
            </button>

            <div className="relative z-10 space-y-4">
              {/* Top Badges & Live Countdown */}
              <div className="flex flex-wrap items-center gap-2 pr-9">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff6b00] via-[#ff8c1a] to-[#ffb347] px-3.5 py-1 text-xs font-black text-[#09090b] shadow-[0_4px_18px_rgba(255,107,0,0.45)]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#09090b]" />
                  🔥 โปรโมชั่นลูกค้าใหม่ PC &amp; Android · โค้ด {PROMO_CODE}
                </span>
                <span className="rounded-full border border-emerald-400/45 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-[var(--zf-ok-text)]">
                  ลดเพิ่มทันที ฿100
                </span>
                <span className="rounded-full border border-[#ff8c2b]/35 bg-[#ff6b00]/10 px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums text-[var(--zf-gold-2)]">
                  เหลือ {countdown.days} วัน {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                </span>
              </div>

              {/* Main Compact Content: Poster + Headline + 2 Tier Cards */}
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-stretch">
                <div className="zf-stage relative mx-auto aspect-square w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--zf-orange-line)] bg-black shadow-[0_14px_34px_-8px_rgba(255,107,0,0.45)] sm:mx-0 sm:w-44">
                  <Image
                    src={assetUrl("/showcase/promo-zfa100.jpg")}
                    alt="โปรเด็ด ZenFlowAI โค้ดลูกค้าใหม่ ZFA100 ลดทันที ฿100 แพ็ก 3 เดือน ฿290 / ตลอดชีพ ฿899"
                    width={512}
                    height={512}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h2
                      id="promo-popup-title"
                      className="text-xl font-extrabold leading-[1.3] text-[var(--zf-strong)] sm:text-[23px]"
                    >
                      ลดเพิ่ม{" "}
                      <span className="bg-gradient-to-r from-[var(--zf-ok-text)] to-[var(--zf-ok-text-2)] bg-clip-text text-transparent">
                        ฿100 ทันที
                      </span>{" "}
                      เมื่อเลือกแพ็ก 3 เดือน หรือ ขายขาดตลอดชีพ
                    </h2>
                    <p className="mt-1 text-xs text-[var(--zf-soft-4)]">
                      หมดเขตสิ้นเดือนนี้ ({PROMO_END_LABEL}) · กดปุ่มซื้อด้านล่างระบบใส่โค้ดให้อัตโนมัติทันที
                    </p>
                  </div>

                  {/* Emerald + Orange Tier Cards matching #promo-zfa100 */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--zf-strong)]">แพ็ก 3 เดือน (PC / Android)</span>
                        <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold text-[var(--zf-ok-text)]">
                          ลด ฿100
                        </span>
                      </div>
                      <p className="mt-1 flex items-baseline gap-2">
                        <span className="text-xl font-black text-[var(--zf-ok-text)]">฿290</span>
                        <del className="text-xs text-[var(--zf-soft-5)]">฿390</del>
                        <span className="text-[11px] text-[var(--zf-soft-1)]">ใช้ยาว 3 เดือน</span>
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--zf-orange-line)] bg-[linear-gradient(135deg,rgba(255,107,0,0.18),rgba(255,166,43,0.06))] px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--zf-strong)]">ขายขาด ตลอดชีพ (PC / Android)</span>
                        <span className="rounded-full bg-[#ff6b00]/25 px-2 py-0.5 text-[10px] font-extrabold text-[var(--zf-gold-2)]">
                          ประหยัด ฿591
                        </span>
                      </div>
                      <p className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-xl font-black text-[var(--zf-gold)]">฿899</span>
                        <del className="text-xs text-[var(--zf-soft-5)]">฿999</del>
                        <del className="text-[11px] text-[var(--zf-soft-6)]">฿1,490</del>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashed Orange Coupon Action Box matching #promo-zfa100 */}
              <div className="space-y-3 rounded-2xl border-2 border-dashed border-[#f97316]/85 bg-[var(--zf-well)]/95 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(0,0,0,calc(0.5*var(--zf-shade)))]">
                {/* Platform switcher so buyers never purchase the wrong platform */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[var(--zf-soft-3)]">เลือกแพลตฟอร์มที่จะใช้งาน:</span>
                  <div className="inline-flex rounded-xl border border-[var(--zf-ink)]/10 bg-[var(--zf-ink)]/[0.04] p-0.5">
                    <button
                      type="button"
                      onClick={() => setPlatform("desktop")}
                      className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        platform === "desktop"
                          ? "bg-[#f97316] text-[#09090b]"
                          : "text-[var(--zf-soft-1)] hover:text-[var(--zf-strong)]"
                      }`}
                    >
                      💻 Windows PC
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlatform("mobile")}
                      className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        platform === "mobile"
                          ? "bg-[#f97316] text-[#09090b]"
                          : "text-[var(--zf-soft-1)] hover:text-[var(--zf-strong)]"
                      }`}
                    >
                      📱 มือถือ Android
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center justify-center gap-2 sm:justify-start">
                    <code className="rounded-xl border border-[#ff8c2b]/45 bg-[#ff6b00]/10 px-3 py-1 font-mono text-xl font-black tracking-[2px] text-[var(--zf-gold)] shadow-inner">
                      {PROMO_CODE}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="cursor-pointer rounded-xl border border-[var(--zf-ink)]/20 bg-[var(--zf-ink)]/[0.08] px-3 py-2 text-xs font-bold text-[var(--zf-strong)] transition-colors hover:border-[#f97316] hover:bg-[var(--zf-ink)]/[0.15]"
                    >
                      {copied ? "คัดลอกแล้ว ✓" : "คัดลอกโค้ด"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:flex sm:items-center">
                    <a
                      href={`${SHOP_URL}/buy?plan=${platform === "mobile" ? "mlife" : "life"}&promo=${PROMO_CODE}`}
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1 rounded-xl px-4 text-[13px] font-extrabold no-underline zf-glow-btn"
                    >
                      <span>
                        ซื้อตลอดชีพ {platform === "mobile" ? "(Android)" : "(PC)"} เหลือ ฿899 →
                      </span>
                    </a>
                    <a
                      href={`${SHOP_URL}/buy?plan=${platform === "mobile" ? "m3m" : "3m"}&promo=${PROMO_CODE}`}
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1 rounded-xl px-3.5 text-[13px] font-bold no-underline zf-ghost-btn"
                    >
                      <span>
                        3 เดือน {platform === "mobile" ? "(Android)" : "(PC)"} ฿290 →
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Footer Conditions + Dismiss */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--zf-soft-4)]">
                <span>เงื่อนไข: ใช้ได้เฉพาะลูกค้าใหม่ PC &amp; Android · ชำระผ่าน PromptPay / บัตร รับคีย์ทันที</span>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="cursor-pointer font-semibold text-[var(--zf-soft-1)] underline underline-offset-4 hover:text-[var(--zf-strong)]"
                >
                  ดูเว็บต่อก่อน
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
