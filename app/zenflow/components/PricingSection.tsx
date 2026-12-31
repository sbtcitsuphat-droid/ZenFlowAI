"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  assetUrl,
  LINE_SUPPORT_URL,
  MOBILE_PRICING_TIERS,
  PRICING_TIERS,
  PROMO_END_ISO,
  PROMO_END_LABEL,
  SHOP_URL,
  buyUrl,
} from "../content";
import { Icon } from "./Icon";
import { usePromoDaysLeft } from "./usePromoDaysLeft";

const RENEW_ERROR_TH: Record<string, string> = {
  INVALID_KEY: "ไม่พบ License Key นี้ในระบบ กรุณาตรวจสอบตัวอักษรอีกครั้ง",
  TRIAL_NOT_RENEWABLE: "คีย์ทดลองใช้ 3 วันต่ออายุไม่ได้ กรุณาเลือกโหมดซื้อคีย์ใหม่",
  ALREADY_PERMANENT: "คีย์นี้เป็นแพ็กเกจขายขาด (ตลอดชีพ) อยู่แล้ว ไม่ต้องต่ออายุเพิ่ม",
  REVOKED: "คีย์นี้ถูกระงับสิทธิ์ กรุณาติดต่อทีมงาน LINE @845lmspf",
  WRONG_PRODUCT: "คีย์นี้ไม่ตรงกับอุปกรณ์ที่เลือก (คีย์คอมพิวเตอร์ Windows กับแอปมือถือ Android แยกกัน กรุณาสลับแท็บให้ตรงกับคีย์เดิม)",
  RENEW_NOT_ALLOWED: "แพ็กเกจนี้ไม่สามารถใช้ต่ออายุคีย์เดิมได้",
  RATE_LIMITED: "ส่งคำขอบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่",
};

const PROMO_ZFA100_CODE = "ZFA100";

/** New-customer price with ZFA100. The code only works on these plans. */
const PROMO_PRICES: Record<string, string> = { "3m": "฿290", m3m: "฿290", life: "฿899", mlife: "฿899" };

export function PricingSection() {
  const copyTimerRef = useRef<number | null>(null);
  const [productTab, setProductTab] = useState<"desktop" | "mobile">("desktop");
  const [purchaseMode, setPurchaseMode] = useState<"new" | "renew">("new");
  const [renewKey, setRenewKey] = useState("");
  const [renewBusyPlan, setRenewBusyPlan] = useState<string | null>(null);
  const [renewError, setRenewError] = useState<string | null>(null);
  const [promoCopied, setPromoCopied] = useState(false);
  const promoActive = usePromoDaysLeft(PROMO_END_ISO) !== 0;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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

  // While some cards carry the new-customer line, all cards keep its height so the buttons stay level.
  const showNewCustomerNote = promoActive && purchaseMode === "new";
  const activeTiers = productTab === "mobile" ? MOBILE_PRICING_TIERS : PRICING_TIERS;

  function selectProduct(next: "desktop" | "mobile") {
    setProductTab(next);
    setRenewError(null);
  }

  function selectMode(next: "new" | "renew") {
    setPurchaseMode(next);
    setRenewError(null);
  }

  return (
    <section id="pricing" className="zf-section">
      <div className="zf-wrap">
        <h2 className="zf-h2">ราคา</h2>
        <p className="zf-lead">
          ทดลองฟรี 3 วันก่อน แล้วค่อยเลือกแพ็กเกจ จ่ายผ่าน QR พร้อมเพย์หรือบัตร ได้ License Key บนหน้าจอทันที
        </p>

        <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div role="group" aria-label="อุปกรณ์ที่ใช้" className="zf-segment self-start">
            <button type="button" aria-pressed={productTab === "desktop"} onClick={() => selectProduct("desktop")}>
              คอม Windows
            </button>
            <button type="button" aria-pressed={productTab === "mobile"} onClick={() => selectProduct("mobile")}>
              มือถือ Android
            </button>
          </div>
          <div role="group" aria-label="ซื้อใหม่หรือต่ออายุ" className="zf-segment self-start">
            <button type="button" aria-pressed={purchaseMode === "new"} onClick={() => selectMode("new")}>
              ซื้อคีย์ใหม่
            </button>
            <button type="button" aria-pressed={purchaseMode === "renew"} onClick={() => selectMode("renew")}>
              ต่ออายุคีย์เดิม
            </button>
          </div>
          <p className="text-sm text-[var(--zf-text-2)] lg:ml-2">คีย์คอมกับคีย์มือถือใช้แทนกันไม่ได้</p>
        </div>

        {purchaseMode === "renew" ? (
          <div className="mt-5 rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-bg)] p-5">
            <label htmlFor="zf-renew-key" className="text-base font-semibold">
              ใส่ License Key เดิม แล้วเลือกแพ็กเกจด้านล่าง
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
              aria-describedby="zf-renew-help"
              className="mt-3 block h-12 w-full max-w-xl rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] px-4 font-mono text-base text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
            />
            <p id="zf-renew-help" className="mt-2 text-sm text-[var(--zf-text-2)]">
              วันใช้งานจะบวกเพิ่มในคีย์เดิม หรืออัปเกรดเป็นขายขาด ฿999 โดยไม่ต้องเปลี่ยนคีย์{" "}
              <Link href="/key" className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-4">
                ลืมคีย์ กู้คืนที่นี่
              </Link>
            </p>
            {renewError && (
              <p
                role="alert"
                className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-base font-medium text-[var(--zf-rose-200)]"
              >
                {renewError}
              </p>
            )}
          </div>
        ) : promoActive ? (
          <div
            id="pricing-promo"
            className="mt-5 flex scroll-mt-24 flex-col gap-4 rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-5 py-4 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex items-center gap-4">
              <a
                href="#promo-zfa100"
                aria-label="ดูโปสเตอร์โปรเด็ด ZenFlowAI โค้ด ZFA100 ขนาดใหญ่"
                className="hidden h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--zf-orange-line)] shadow-sm transition-transform hover:scale-105 sm:block"
              >
                <Image
                  src={assetUrl("/showcase/promo-zfa100.jpg")}
                  alt="โปรเด็ด ZenFlowAI โค้ด ZFA100 ลดทันที ฿100"
                  width={128}
                  height={128}
                  className="h-full w-full object-cover"
                />
              </a>
              <p className="text-base text-[var(--zf-text)]">
                <strong className="font-semibold">ลูกค้าใหม่ลดทันที ฿100</strong> ด้วยโค้ด {PROMO_ZFA100_CODE}{" "}
                <strong className="font-semibold text-[var(--zf-orange-text)]">ขายขาดตลอดชีพเหลือ ฿899</strong>{" "}
                หรือแพ็ก 3 เดือนเหลือ ฿290 ใช้ได้{PROMO_END_LABEL} กดซื้อจากปุ่มในแพ็กเกจ ระบบใส่โค้ดให้เอง
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyPromo}
              className="zf-ghost-btn inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[10px] px-4 text-sm font-semibold"
            >
              <Icon name={promoCopied ? "check" : "copy"} />
              <span aria-live="polite">{promoCopied ? "คัดลอกแล้ว" : `คัดลอก ${PROMO_ZFA100_CODE}`}</span>
            </button>
          </div>
        ) : null}

        <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
          {activeTiers.map((tier) => {
            const promoPrice = promoActive && purchaseMode === "new" ? PROMO_PRICES[tier.buyPlan] : undefined;
            const isLifetime = tier.buyPlan === "life" || tier.buyPlan === "mlife";
            const mainButton = `zf-btn w-full ${tier.featured ? "zf-glow-btn" : "zf-ghost-btn"}`;
            const orderedHighlights = isLifetime
              ? [...tier.highlights.slice(-2).reverse(), ...tier.highlights.slice(0, -2)]
              : tier.highlights;

            return (
              <li
                key={tier.id}
                className={`relative flex flex-col overflow-hidden rounded-[22px] ${
                  tier.featured
                    ? "zf-card-featured border-2 border-[var(--zf-orange)] max-xl:order-first xl:-my-3 xl:z-10"
                    : "zf-card-elevated border border-[var(--zf-line)] bg-[var(--zf-surface)]"
                }`}
              >
                {tier.featured && (
                  <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#fb923c] to-[#f97316] px-5 py-2.5 text-xs font-bold text-[#17120d]">
                    <span className="whitespace-nowrap">ยอดนิยม · คุ้มสุด</span>
                    <span className="whitespace-nowrap rounded-full bg-black/15 px-2.5 py-0.5 font-mono text-xs font-bold text-[#17120d]">
                      {promoPrice ? `${PROMO_ZFA100_CODE} ลด ฿100` : "จ่ายครั้งเดียวจบ"}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex min-h-8 items-center justify-between gap-2">
                    <h3 className={tier.featured ? "text-xl font-bold text-[var(--zf-text)]" : "text-lg font-semibold"}>
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="shrink-0 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-0.5 text-xs font-bold text-[var(--zf-orange-text)]">
                        แนะนำ
                      </span>
                    )}
                  </div>

                  {tier.featured && promoPrice ? (
                    <div className="mt-4 xl:min-h-[87px]">
                      <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span className="text-5xl font-extrabold leading-none tabular-nums text-[var(--zf-orange-text)]">
                          {promoPrice}
                        </span>
                        <span className="text-xl font-semibold tabular-nums text-[var(--zf-text-3)]">
                          <s>{tier.priceText}</s>
                        </span>
                      </p>
                      <p className="mt-2 inline-flex items-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--zf-orange-text)]">
                        ลูกค้าใหม่ประหยัดทันที ฿100
                      </p>
                    </div>
                  ) : (
                    <p
                      className={`mt-4 flex flex-wrap content-start items-baseline gap-x-3 ${
                        showNewCustomerNote ? "xl:min-h-[87px]" : ""
                      }`}
                    >
                      <span className="text-5xl font-bold leading-tight tabular-nums">{tier.priceText}</span>
                      {promoPrice && showNewCustomerNote && (
                        <span className="text-base font-semibold text-[var(--zf-orange-text)]">
                          ลูกค้าใหม่ลด ฿100 เหลือ {promoPrice}
                        </span>
                      )}
                    </p>
                  )}

                  <p className="mt-1.5 text-sm text-[var(--zf-text-2)] xl:min-h-12">{tier.periodLabel}</p>

                  {tier.featured && (
                    <div className="mt-4 rounded-xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3.5 py-2.5 text-xs leading-relaxed">
                      <p className="font-bold text-[var(--zf-text)]">จ่ายครั้งเดียว ใช้ได้ตลอดชีพ ไม่มีรายเดือน</p>
                      <p className="mt-0.5 text-[var(--zf-text-2)]">
                        {promoPrice
                          ? "เพิ่มจากแพ็ก 6 เดือนแค่ ฿209 ได้อัปเดตเวอร์ชันใหม่ฟรีตลอดไป"
                          : "คุ้มกว่าต่อแพ็ก 6 เดือน 2 รอบ พร้อมอัปเดตฟรีทุกเวอร์ชัน"}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 flex flex-col gap-1 xl:min-h-[96px]">
                    {purchaseMode === "renew" ? (
                      <button
                        type="button"
                        disabled={renewBusyPlan !== null}
                        onClick={() => handleRenewCheckout(tier.buyPlan)}
                        className={`${mainButton} disabled:opacity-60`}
                      >
                        {renewBusyPlan === tier.buyPlan
                          ? "กำลังเปิดหน้าชำระเงิน..."
                          : isLifetime
                            ? `อัปเกรดเป็นขายขาด ${tier.priceText}`
                            : `ต่ออายุ ${tier.name}`}
                      </button>
                    ) : promoPrice ? (
                      <>
                        <a
                          href={`${SHOP_URL}/buy?plan=${tier.buyPlan}&promo=${PROMO_ZFA100_CODE}`}
                          rel="noopener noreferrer"
                          className={mainButton}
                        >
                          {isLifetime ? `ซื้อขายขาดตลอดชีพ ${promoPrice}` : `ลูกค้าใหม่ ซื้อ ${promoPrice}`}
                        </a>
                        <a href={buyUrl(tier.buyPlan)} rel="noopener noreferrer" className="zf-link justify-center text-sm">
                          เคยซื้อแล้ว ซื้อราคา {tier.priceText}
                        </a>
                      </>
                    ) : (
                      <a href={buyUrl(tier.buyPlan)} rel="noopener noreferrer" className={mainButton}>
                        {isLifetime ? `ซื้อขายขาดตลอดชีพ ${tier.priceText}` : `ซื้อ ${tier.priceText}`}
                      </a>
                    )}
                  </div>

                  <ul className="mt-4 space-y-2.5 border-t border-[var(--zf-line)] pt-5">
                    {orderedHighlights.map((bullet, idx) => {
                      const highlightLifetimePerk = isLifetime && idx < 2;
                      return (
                        <li
                          key={bullet}
                          className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                            highlightLifetimePerk ? "font-semibold text-[var(--zf-text)]" : "text-[var(--zf-text-2)]"
                          }`}
                        >
                          <Icon
                            name="check"
                            className={`mt-0.5 h-5 w-5 shrink-0 ${
                              highlightLifetimePerk ? "text-[var(--zf-orange-text)]" : "text-[var(--zf-ok-text)]"
                            }`}
                          />
                          {bullet}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-[var(--zf-text-2)]">
          ชำระเงินปลอดภัยผ่าน QR พร้อมเพย์หรือบัตร หากมีปัญหาทัก{" "}
          <a
            href={LINE_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-4"
          >
            LINE @845lmspf
          </a>{" "}
          หรือ{" "}
          <Link href="/key" className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-4">
            เช็กวันหมดอายุของคีย์
          </Link>
        </p>
      </div>
    </section>
  );
}
