"use client";

import { CSSProperties, useEffect, useRef } from "react";
import { LINE_SUPPORT_URL, PRICING_TIERS, buyUrl } from "../content";
import { CountUp } from "./CountUp";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

function parseBaht(priceText: string): number {
  const digits = priceText.replace(/[^\d]/g, "");
  return Number(digits) || 0;
}

export function PricingSection() {
  const fanRef = useRef<HTMLDivElement>(null);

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

  const centerOffset = (PRICING_TIERS.length - 1) / 2;

  return (
    <section id="pricing" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Reveal index={0}>
            <span className="inline-flex items-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-1 text-xs font-semibold text-[var(--zf-orange-hi)]">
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

      <Reveal index={2}>
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--zf-orange-line)] bg-[linear-gradient(120deg,rgba(255,107,0,0.16)_0%,rgba(255,158,0,0.06)_55%,rgba(20,22,29,0.9)_100%)] px-5 py-4 shadow-[0_0_32px_rgba(255,107,0,0.12)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--zf-orange)] to-[var(--zf-orange-hi)] px-3 py-1 text-xs font-black text-[#09090b] shadow-sm">
              ⚡ โปรโมชั่นพิเศษตอนนี้
            </span>
            <p className="text-sm font-semibold text-[var(--zf-text)] sm:text-base">
              แพ็กเกจขายขาด (Lifetime) เหลือเพียง{" "}
              <span className="text-lg font-black text-[var(--zf-orange-hi)]">฿999</span>{" "}
              <span className="text-xs font-medium text-[var(--zf-text-2)] sm:text-sm">
                จากปกติ <span className="line-through">฿1,490</span> (ประหยัดทันที ฿491 · ลด 33%)
              </span>
            </p>
          </div>
          <span className="shrink-0 text-xs font-semibold text-[var(--zf-orange-hi)]">
            จ่ายครั้งเดียว · ใช้ได้ตลอดชีพไม่มีรายเดือน
          </span>
        </div>
      </Reveal>

      <RevealGroup staggerMs={120}>
        <div ref={fanRef} className="zf-pricing-fan grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier, idx) => {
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
                          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--zf-orange-hi)]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--zf-orange-hi)]" />
                            <span>โปรตอนนี้ · {tier.promoBadge}</span>
                          </div>
                        )}
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span
                            className={`font-extrabold tracking-tight ${
                              tier.featured
                                ? "bg-gradient-to-r from-white via-[#ffe0b8] to-[var(--zf-orange-hi)] bg-clip-text text-4xl text-transparent sm:text-5xl"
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

                    <a
                      href={buyUrl(tier.buyPlan)}
                      rel="noopener noreferrer"
                      className={`group mt-6 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold ${
                        tier.featured ? "zf-glow-btn" : "zf-ghost-btn"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <span aria-hidden="true" className="zf-arrow-nudge">
                        →
                      </span>
                    </a>
                  </article>
                </RevealItem>
              </div>
            );
          })}
        </div>
      </RevealGroup>
    </section>
  );
}
