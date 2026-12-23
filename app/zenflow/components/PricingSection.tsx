"use client";

import Image from "next/image";
import Link from "next/link";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { assetUrl, LINE_SUPPORT_URL, MOBILE_PRICING_TIERS, PRICING_TIERS, PROMO_END_LABEL, SHOP_URL, buyUrl } from "../content";
import { CountUp } from "./CountUp";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { useModalFocusTrap } from "./useModalFocusTrap";

const RENEW_ERROR_TH: Record<string, string> = {
  INVALID_KEY: "ไม่พบ License Key นี้ในระบบ กรุณาตรวจสอบตัวอักษรอีกครั้ง",
  TRIAL_NOT_RENEWABLE: "คีย์ทดลองใช้ 3 วันต่ออายุไม่ได้ กรุณาเลือกโหมดซื้อคีย์ใหม่",
  ALREADY_PERMANENT: "คีย์นี้เป็นแพ็กเกจขายขาด (ตลอดชีพ) อยู่แล้ว ไม่ต้องต่ออายุเพิ่ม",
  REVOKED: "คีย์นี้ถูกระงับสิทธิ์ กรุณาติดต่อทีมงาน LINE @845lmspf",
  WRONG_PRODUCT: "คีย์นี้ไม่ตรงกับอุปกรณ์ที่เลือก (คีย์คอมพิวเตอร์ Windows กับแอปมือถือ Android แยกกัน กรุณาสลับแท็บให้ตรงกับคีย์เดิม)",
  RENEW_NOT_ALLOWED: "แพ็กเกจนี้ไม่สามารถใช้ต่ออายุคีย์เดิมได้",
  RATE_LIMITED: "ส่งคำขอบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่",
};

function parseBaht(priceText: string): number {
  const digits = priceText.replace(/[^\d]/g, "");
  return Number(digits) || 0;
}

const PROMO_ZFA100_CODE = "ZFA100";

export function PricingSection() {
  const fanRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const promoLightboxRef = useRef<HTMLDivElement>(null);
  const [productTab, setProductTab] = useState<"desktop" | "mobile">("desktop");
  const [purchaseMode, setPurchaseMode] = useState<"new" | "renew">("new");
  const [renewKey, setRenewKey] = useState("");
  const [renewBusyPlan, setRenewBusyPlan] = useState<string | null>(null);
  const [renewError, setRenewError] = useState<string | null>(null);
  const [promoCopied, setPromoCopied] = useState(false);
  const [promoLightboxOpen, setPromoLightboxOpen] = useState(false);

  useModalFocusTrap(promoLightboxOpen, promoLightboxRef);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!promoLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPromoLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [promoLightboxOpen]);

  function handleCopyPromo() {
    navigator.clipboard?.writeText(PROMO_ZFA100_CODE).catch(() => {});
    setPromoCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setPromoCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  }

  async function handleRenewCheckout(planId: string) {
    const trimmed = renewKey.trim();
    if (!trimmed) {
      setRenewError("กรุณากรอก License Key เดิมของคุณก่อนกดต่ออายุครับ");
      return;
    }
    setRenewBusyPlan(planId);
    setRenewError(null);
    try {
      const resp = await fetch(`${SHOP_URL}/v1/shop/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ plan: planId, renew_key: trimmed }),
      });
      const data = await resp.json().catch(() => null);
      if (!resp.ok || !data?.ok || !data?.url) {
        const msg = (data?.code && RENEW_ERROR_TH[data.code]) || data?.detail || "ไม่สามารถเปิดหน้าชำระเงินได้ กรุณาลองใหม่";
        setRenewError(msg);
        return;
      }
      let checkoutTarget: URL;
      try {
        checkoutTarget = new URL(String(data.url));
      } catch {
        setRenewError("ลิงก์ชำระเงินไม่ถูกต้อง กรุณาลองใหม่หรือทัก LINE @845lmspf");
        return;
      }
      if (checkoutTarget.protocol !== "https:" || (checkoutTarget.hostname !== "checkout.stripe.com" && !checkoutTarget.hostname.endsWith(".stripe.com"))) {
        setRenewError("ลิงก์ชำระเงินปลายทางไม่ปลอดภัย กรุณาติดต่อ LINE @845lmspf");
        return;
      }
      window.location.assign(checkoutTarget.toString());
    } catch {
      setRenewError("ไม่สามารถเชื่อมต่อระบบชำระเงินได้ กรุณาลองใหม่หรือทัก LINE @845lmspf");
    } finally {
      setRenewBusyPlan(null);
    }
  }

  // Scroll-driven viewport progress (--vp: 0 -> 1) to fan out the pricing deck smoothly
  useEffect(() => {
    const el = fanRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (reducedMotion.matches || window.innerWidth < 1024) {
        el.style.setProperty("--vp", "1");
        return;
      }
      const rect = el.getBoundingClientRect();
      const startY = window.innerHeight * 0.96;
      const endY = window.innerHeight * 0.34;
      const progress = Math.max(0, Math.min(1, (startY - rect.top) / Math.max(1, startY - endY)));
      el.style.setProperty("--vp", progress.toFixed(4));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeTiers = productTab === "mobile" ? MOBILE_PRICING_TIERS : PRICING_TIERS;
  const centerOffset = (activeTiers.length - 1) / 2;

  return (
    <section id="pricing" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Reveal index={0}>
            <span className="inline-flex items-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-1 text-xs font-semibold text-[var(--zf-orange-text)]">
              ทดลองใช้ฟรี 3 วัน · ครบทุกฟีเจอร์ ไม่ต้องจ่ายก่อน
            </span>
          </Reveal>
          <Reveal index={1}>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--zf-text)] sm:text-4xl">
              แพ็กเกจราคา ZenFlowAI
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-3 text-base text-[var(--zf-text-2)]">
              เริ่มทดลองฟรี 3 วันได้ทันทีในโปรแกรม เมื่อพร้อมใช้งานต่อ กดซื้อแพ็กเกจแล้วชำระผ่าน QR พร้อมเพย์หรือบัตร
              รับ License Key บนหน้าจอทันทีหลังชำระเงิน
            </p>
            <p className="mt-2 text-xs text-[var(--zf-text-3)]">
              ชำระเงินผ่าน Stripe อย่างปลอดภัย · มีปัญหาทัก{" "}
              <a href={LINE_SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--zf-text)]">
                LINE @845lmspf
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal index={2} className="shrink-0">
          <a
            href="#download"
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-5 text-sm zf-glow-btn"
          >
            <span>ดาวน์โหลดทดลองฟรี 3 วัน</span>
            <span aria-hidden="true" className="zf-arrow-nudge">
              →
            </span>
          </a>
        </Reveal>
      </div>

      {/* Featured Spotlight: New-Customer PC Promo ZFA100 */}
      <Reveal index={1}>
        <section
          id="promo-zfa100"
          className="scroll-mt-24 zf-conic-card relative mb-6 overflow-hidden rounded-3xl p-5 sm:p-7 text-[var(--zf-soft-7)] shadow-[0_24px_70px_-18px_rgba(255,107,0,0.42)]"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.28)_0%,transparent_70%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(74,222,128,0.16)_0%,transparent_70%)] blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Visual Promo Poster */}
            <button
              type="button"
              onClick={() => setPromoLightboxOpen(true)}
              aria-label="ขยายดูโปสเตอร์โปรโมชั่น ZFA100 ขนาดเต็ม"
              className="zf-stage group relative mx-auto aspect-square w-52 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--zf-orange-line)] bg-black shadow-[0_18px_42px_-8px_rgba(255,107,0,0.48)] transition-transform duration-300 hover:scale-[1.03] sm:w-52 lg:mx-0 lg:w-52"
            >
              <Image
                src={assetUrl("/showcase/promo-zfa100.jpg")}
                alt="โปรเด็ด ZenFlowAI โค้ดลูกค้าใหม่ ZFA100 ลดทันที ฿100 แพ็ก 3 เดือน ฿290 / ตลอดชีพ ฿899"
                width={512}
                height={512}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="zf-stage pointer-events-none absolute inset-x-2 bottom-2 rounded-full border border-[var(--zf-ink)]/20 bg-black/80 px-2.5 py-1 text-center text-[11px] font-bold text-[var(--zf-orange-text)] backdrop-blur-sm">
                🔍 คลิกดูโปสเตอร์เต็ม
              </span>
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff6b00] via-[#ff8c1a] to-[#ffb347] px-3.5 py-1 text-xs font-black text-[#09090b] shadow-[0_4px_18px_rgba(255,107,0,0.45)]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#09090b]" />
                  🔥 โปรโมชั่นลูกค้าใหม่ PC &amp; Android · โค้ด ZFA100
                </span>
                <span className="rounded-full border border-emerald-400/45 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-[var(--zf-ok-text)]">
                  ลดเพิ่มทันที ฿100
                </span>
                <span className="rounded-full border border-[#ff8c2b]/35 bg-[#ff6b00]/10 px-3 py-1 text-xs font-bold text-[var(--zf-gold-2)]">
                  หมดเขตสิ้นเดือนนี้ ({PROMO_END_LABEL})
                </span>
              </div>

              <h3 className="mt-3 mb-2 text-2xl font-extrabold leading-[1.3] text-[var(--zf-strong)] sm:text-[26px]">
                ลดเพิ่ม <span className="bg-gradient-to-r from-[var(--zf-ok-text)] to-[var(--zf-ok-text-2)] bg-clip-text text-transparent">฿100 ทันที</span>{" "}
                เมื่อเลือกแพ็ก 3 เดือน หรือ ขายขาดตลอดชีพ
              </h3>

              {/* Two Highlighted Discount Tier Chips */}
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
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
                    <span className="text-[11px] text-[var(--zf-soft-1)]">เท่า 1 เดือน ใช้ยาว 3 เดือน</span>
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--zf-orange-line)] bg-[linear-gradient(135deg,rgba(255,107,0,0.18),rgba(255,166,43,0.06))] px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--zf-strong)]">แพ็กขายขาด ตลอดชีพ (PC / Android)</span>
                    <span className="rounded-full bg-[#ff6b00]/25 px-2 py-0.5 text-[10px] font-extrabold text-[var(--zf-gold-2)]">
                      ประหยัดรวม ฿591
                    </span>
                  </div>
                  <p className="mt-1 flex items-baseline gap-2">
                    <span className="text-xl font-black text-[var(--zf-gold)]">฿899</span>
                    <del className="text-xs text-[var(--zf-soft-5)]">฿999</del>
                    <del className="text-[11px] text-[var(--zf-soft-6)]">฿1,490</del>
                    <span className="text-[11px] text-[var(--zf-gold-4)]">จ่ายครั้งเดียวจบ</span>
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-xs text-[var(--zf-soft-4)]">
                เงื่อนไข: ใช้ได้เฉพาะลูกค้าใหม่ทั้ง Windows PC และ Android สำหรับแพ็ก 3 เดือน (ขั้นต่ำ ฿390) หรือ ตลอดชีพ · กดปุ่มซื้อทางขวา ระบบใส่โค้ดให้อัตโนมัติทันที
              </p>
            </div>

            <div className="w-full shrink-0 rounded-2xl border-2 border-dashed border-[#f97316]/85 bg-[var(--zf-well)]/95 px-4 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(0,0,0,calc(0.5*var(--zf-shade)))] lg:w-[300px]">
              <div className="mb-1.5 text-xs font-semibold text-[var(--zf-soft-2)]">
                กดปุ่มซื้อด้านล่างเพื่อใช้โค้ดอัตโนมัติ
              </div>
              <div className="mb-3.5 flex items-center justify-center gap-2">
                <code
                  id="zfa100-code"
                  className="rounded-xl border border-[#ff8c2b]/45 bg-[#ff6b00]/10 px-3.5 py-1.5 font-mono text-[22px] font-black tracking-[2px] text-[var(--zf-gold)] shadow-inner"
                >
                  {PROMO_ZFA100_CODE}
                </code>
                <button
                  type="button"
                  onClick={handleCopyPromo}
                  className="cursor-pointer rounded-xl border border-[var(--zf-ink)]/20 bg-[var(--zf-ink)]/[0.08] px-3.5 py-2 text-xs font-bold text-[var(--zf-strong)] transition-colors hover:border-[#f97316] hover:bg-[var(--zf-ink)]/[0.15]"
                >
                  {promoCopied ? "คัดลอกแล้ว ✓" : "คัดลอกโค้ด"}
                </button>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                <a
                  href={`${SHOP_URL}/buy?plan=${productTab === "mobile" ? "mlife" : "life"}&promo=${PROMO_ZFA100_CODE}`}
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-full items-center justify-center gap-1 rounded-xl px-3 text-[13px] font-extrabold no-underline zf-glow-btn"
                >
                  <span>
                    ซื้อตลอดชีพ {productTab === "mobile" ? "(Android)" : "(PC)"} เหลือ ฿899 →
                  </span>
                </a>
                <a
                  href={`${SHOP_URL}/buy?plan=${productTab === "mobile" ? "m3m" : "3m"}&promo=${PROMO_ZFA100_CODE}`}
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-full items-center justify-center gap-1 rounded-xl px-3 text-[13px] font-bold no-underline zf-ghost-btn"
                >
                  <span>
                    ซื้อ 3 เดือน {productTab === "mobile" ? "(Android)" : "(PC)"} เหลือ ฿290 →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal index={2}>
        <div className="mb-7 flex flex-col justify-between gap-4 rounded-2xl border border-[#ff9838]/25 bg-[linear-gradient(120deg,rgba(255,107,0,0.1)_0%,rgba(255,158,0,0.03)_55%,var(--zf-fade-3)_100%)] px-5 py-3.5 backdrop-blur-md sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff9838]/40 bg-[#ff6b00]/15 px-3 py-0.5 text-xs font-extrabold text-[var(--zf-gold-2)]">
              ⚡ โปรส่งท้ายปี · ลด 33%
            </span>
            <p className="text-xs font-semibold text-[var(--zf-text-2)] sm:text-sm">
              ขายขาดตลอดชีพปกติ{" "}
              <span className="line-through">฿1,490</span> เหลือ{" "}
              <span className="font-extrabold text-[var(--zf-orange-text)]">฿999</span>{" "}
              (ลูกค้าใหม่ใช้ <code className="font-mono text-[var(--zf-strong)]">ZFA100</code> เหลือ{" "}
              <span className="font-extrabold text-[var(--zf-ok-text)]">฿899</span>)
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[#ff8c2b]/30 bg-[#ff6b00]/10 px-3 py-1 text-xs font-bold text-[var(--zf-gold-2)]">
            หมดเขตสิ้นปี ({PROMO_END_LABEL})
          </span>
        </div>
      </Reveal>

      <Reveal index={2}>
        <div className="mb-6 rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] p-4 sm:p-5">
          {/* Device Platform Switcher: Windows PC vs Android Mobile */}
          <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--zf-line)] pb-4 sm:flex-row sm:items-center">
            <div className="inline-flex w-fit rounded-xl border border-[var(--zf-orange-line)]/60 bg-[var(--zf-bg)] p-1">
              <button
                type="button"
                onClick={() => {
                  setProductTab("desktop");
                  setRenewError(null);
                }}
                className={`rounded-lg px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                  productTab === "desktop"
                    ? "bg-[var(--zf-orange)] text-[#09090b] shadow-sm"
                    : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                }`}
              >
                💻 คอมพิวเตอร์ Windows (PC)
              </button>
              <button
                type="button"
                onClick={() => {
                  setProductTab("mobile");
                  setRenewError(null);
                }}
                className={`rounded-lg px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                  productTab === "mobile"
                    ? "bg-[var(--zf-orange)] text-[#09090b] shadow-sm"
                    : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                }`}
              >
                📱 แอปมือถือ Android
              </button>
            </div>

            {productTab === "mobile" ? (
              <a
                href="#download-android"
                className="text-xs font-semibold text-[var(--zf-orange-text)] underline-offset-4 hover:underline"
              >
                ดาวน์โหลดแอป Android ทดลองฟรี 3 วัน ↓
              </a>
            ) : (
              <span className="text-xs text-[var(--zf-text-3)]">
                คีย์ Windows PC และคีย์แอปมือถือ Android แยกกัน
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex w-fit rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] p-1">
              <button
                type="button"
                onClick={() => {
                  setPurchaseMode("new");
                  setRenewError(null);
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  purchaseMode === "new"
                    ? "bg-[var(--zf-orange)] text-[#09090b]"
                    : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                }`}
              >
                ซื้อคีย์ใหม่ (เครื่องใหม่)
              </button>
              <button
                type="button"
                onClick={() => setPurchaseMode("renew")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  purchaseMode === "renew"
                    ? "bg-[var(--zf-orange)] text-[#09090b]"
                    : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                }`}
              >
                ต่ออายุ / อัปเกรดคีย์เดิม
              </button>
            </div>

            <Link
              href="/key"
              className="text-xs font-semibold text-[var(--zf-orange-text)] underline-offset-4 hover:underline"
            >
              เช็กวันหมดอายุ / ลืมคีย์ กู้คืนที่นี่ →
            </Link>
          </div>

          {purchaseMode === "renew" && (
            <div className="mt-4 border-t border-[var(--zf-line)] pt-4">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <label className="text-xs font-semibold text-[var(--zf-silver)] shrink-0" htmlFor="zf-renew-key">
                  กรอก License Key เดิมของคุณ:
                </label>
                <input
                  id="zf-renew-key"
                  type="text"
                  maxLength={120}
                  value={renewKey}
                  onChange={(e) => {
                    setRenewKey(e.target.value);
                    if (renewError) setRenewError(null);
                  }}
                  placeholder="REELS-TIME-XXXX-XXXX"
                  className="flex-1 rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-3.5 py-2.5 font-mono text-xs text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)] sm:text-sm"
                />
              </div>
              <p className="mt-2 text-[11px] text-[var(--zf-text-3)]">
                ใส่คีย์เดิมแล้วกดเลือกแพ็กเกจด้านล่าง เพื่อบวกวันเพิ่มหรืออัปเกรดเป็นขายขาด ฿999 โดยไม่ต้องเปลี่ยนคีย์ใหม่
              </p>
              {renewError && (
                <p className="mt-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-medium text-[var(--zf-rose-200)]">
                  {renewError}
                </p>
              )}
            </div>
          )}
        </div>
      </Reveal>

      <RevealGroup staggerMs={120}>
        <div ref={fanRef} className="zf-pricing-fan grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activeTiers.map((tier, idx) => {
            const offset = idx - centerOffset;
            const numericPrice = parseBaht(tier.priceText);

            return (
              <div
                key={tier.id}
                style={
                  {
                    "--k": offset,
                    "--k-abs": Math.abs(offset),
                  } as CSSProperties
                }
                className={`zf-fan-card ${tier.featured ? "lg:z-10" : "lg:z-0"}`}
              >
                <RevealItem index={idx} className="h-full">
                  <article
                    className={`relative flex h-full flex-col justify-between rounded-2xl p-6 ${
                      tier.featured
                        ? "zf-conic-card shadow-[0_14px_45px_rgba(255,107,0,0.22)]"
                        : "zf-rim-card"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-[var(--zf-text)]">{tier.name}</h3>
                        {tier.featured && (
                          <span className="rounded-full bg-gradient-to-r from-[var(--zf-orange)] to-[var(--zf-orange-hi)] px-2.5 py-0.5 text-[11px] font-extrabold text-[#09090b] shadow-sm">
                            คุ้มที่สุด
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--zf-text-2)]">
                        {tier.subtitle}
                      </p>

                      <div className="mt-5">
                        {tier.promoBadge && (
                          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--zf-orange-text)]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--zf-orange-hi)]" />
                            <span>โปรตอนนี้ · {tier.promoBadge}</span>
                          </div>
                        )}
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span
                            className={`font-extrabold tracking-tight ${
                              tier.featured
                                ? "bg-gradient-to-r from-[var(--zf-strong)] via-[var(--zf-gold-5)] to-[var(--zf-orange-text)] bg-clip-text text-4xl text-transparent sm:text-5xl"
                                : "text-3xl text-[var(--zf-text)] sm:text-4xl"
                            }`}
                          >
                            <CountUp
                              prefix="฿"
                              target={numericPrice}
                              durationMs={950 + idx * 120}
                            />
                          </span>
                          {tier.originalPriceText && (
                            <span className="text-sm font-bold text-[var(--zf-text-2)]">
                              จากปกติ{" "}
                              <span className="text-[var(--zf-text-3)] line-through">
                                {tier.originalPriceText}
                              </span>
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs text-[var(--zf-text-2)]">{tier.periodLabel}</p>
                      </div>

                      <ul className="mt-5 space-y-2.5 border-t border-[var(--zf-line)] pt-5">
                        {tier.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--zf-silver)]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-[var(--zf-orange-hi)]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {purchaseMode === "renew" ? (
                      <button
                        type="button"
                        disabled={renewBusyPlan !== null}
                        onClick={() => handleRenewCheckout(tier.buyPlan)}
                        className={`group mt-6 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold disabled:opacity-60 ${
                          tier.featured ? "zf-glow-btn" : "zf-ghost-btn"
                        }`}
                      >
                        <span>
                          {renewBusyPlan === tier.buyPlan
                            ? "กำลังเปิดหน้าชำระเงิน..."
                            : tier.buyPlan === "life" || tier.buyPlan === "mlife"
                              ? "อัปเกรดคีย์เดิมเป็นขายขาด ฿999"
                              : `ต่ออายุคีย์เดิม (${tier.name})`}
                        </span>
                        <span aria-hidden="true" className="zf-arrow-nudge">
                          →
                        </span>
                      </button>
                    ) : (
                      <div className="mt-6 space-y-2">
                        {(tier.buyPlan === "3m" ||
                          tier.buyPlan === "life" ||
                          tier.buyPlan === "m3m" ||
                          tier.buyPlan === "mlife") && (
                          <a
                            href={`${SHOP_URL}/buy?plan=${tier.buyPlan}&promo=${PROMO_ZFA100_CODE}`}
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2 text-[11px] font-extrabold text-[var(--zf-ok-text)] transition-colors hover:bg-emerald-500/25"
                          >
                            <span>🎁 ลูกค้าใหม่โค้ด ZFA100</span>
                            <span className="text-[var(--zf-strong)]">
                              เหลือ {tier.buyPlan === "3m" || tier.buyPlan === "m3m" ? "฿290" : "฿899"} →
                            </span>
                          </a>
                        )}
                        <a
                          href={buyUrl(tier.buyPlan)}
                          rel="noopener noreferrer"
                          className={`group inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold ${
                            tier.featured ? "zf-glow-btn" : "zf-ghost-btn"
                          }`}
                        >
                          <span>{tier.ctaLabel}</span>
                          <span aria-hidden="true" className="zf-arrow-nudge">
                            →
                          </span>
                        </a>
                      </div>
                    )}
                  </article>
                </RevealItem>
              </div>
            );
          })}
        </div>
      </RevealGroup>

      {/* Lightbox Modal for Full Promo Poster */}
      {promoLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="โปสเตอร์โปรโมชั่นโค้ด ZFA100"
          onClick={() => setPromoLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            ref={promoLightboxRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-xl flex-col items-center rounded-3xl border border-[var(--zf-orange-line)] bg-[var(--zf-surface)] p-4 shadow-2xl"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[var(--zf-strong)]">โปรเด็ดลูกค้าใหม่ PC &amp; Android · โค้ด {PROMO_ZFA100_CODE}</p>
                <p className="text-xs text-[var(--zf-text-3)]">ลดทันที ฿100 สำหรับแพ็ก 3 เดือน (฿290) หรือ ตลอดชีพ (฿899)</p>
              </div>
              <button
                type="button"
                onClick={() => setPromoLightboxOpen(false)}
                aria-label="ปิดหน้าต่างรูปโปรโมชั่น"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--zf-ink)]/15 bg-[var(--zf-bg)] text-sm text-[var(--zf-strong)] hover:border-[var(--zf-orange)]"
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-2xl border border-[var(--zf-ink)]/10">
              <Image
                src={assetUrl("/showcase/promo-zfa100.jpg")}
                alt="โปรเด็ด ZenFlowAI โค้ด ZFA100 ลดทันที ฿100"
                width={1024}
                height={1024}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-4 flex w-full flex-wrap gap-2">
              <a
                href={`${SHOP_URL}/buy?plan=${productTab === "mobile" ? "m3m" : "3m"}&promo=${PROMO_ZFA100_CODE}`}
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-xl px-4 py-2.5 text-xs font-bold zf-glow-btn"
              >
                สมัครแพ็ก 3 เดือน{productTab === "mobile" ? " Android" : ""} (฿290) →
              </a>
              <a
                href={`${SHOP_URL}/buy?plan=${productTab === "mobile" ? "mlife" : "life"}&promo=${PROMO_ZFA100_CODE}`}
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-xl px-4 py-2.5 text-xs font-bold zf-ghost-btn"
              >
                ตลอดชีพ{productTab === "mobile" ? " Android" : ""} (฿899) →
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
