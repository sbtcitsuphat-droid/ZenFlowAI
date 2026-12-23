"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { LINE_SUPPORT_URL, SHOP_URL } from "../content";

interface KeyStatusResult {
  masked_key: string;
  key_type: "trial" | "timed" | "permanent";
  status: "active" | "revoked" | "expired";
  duration_days: number | null;
  activated: boolean;
  first_activated_at: string | null;
  expires_at: string | null;
  device_bound: boolean;
  product?: "desktop" | "mobile";
  can_renew: boolean;
  moves_used: number;
  move_limit: number;
  move_window_days: number;
}

type PortalTab = "status" | "recover";

const EMAIL_PATTERN = /^[^<>\s@]+@[^<>\s@]+\.[^<>\s@]+$/;

function formatThaiDateTime(iso: string | null): string {
  if (!iso) return "-";
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return "-";
  return new Date(ms).toLocaleDateString("th-TH", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function keyTypeLabel(
  keyType: KeyStatusResult["key_type"],
  durationDays: number | null,
  product?: KeyStatusResult["product"],
): string {
  const prefix = product === "mobile" ? "แอปมือถือ Android" : "PRO (PC Windows)";
  if (keyType === "permanent") return `${prefix} ขายขาด (ตลอดชีพ)`;
  if (keyType === "trial") {
    return `${product === "mobile" ? "แอปมือถือ Android " : ""}ทดลองใช้ฟรี ${durationDays ?? 3} วัน`;
  }
  return durationDays ? `${prefix} แบบกำหนดระยะเวลา (${durationDays} วัน)` : `${prefix} แบบกำหนดระยะเวลา`;
}

function statusBadgeMeta(status: KeyStatusResult["status"]): { text: string; cls: string } {
  if (status === "active") {
    return {
      text: "ใช้งานได้ปกติ",
      cls: "border-emerald-500/40 bg-emerald-500/15 text-[var(--zf-emerald-300)]",
    };
  }
  if (status === "expired") {
    return {
      text: "หมดอายุแล้ว",
      cls: "border-amber-500/40 bg-amber-500/15 text-[var(--zf-amber-300)]",
    };
  }
  return {
    text: "ถูกระงับสิทธิ์",
    cls: "border-rose-500/40 bg-rose-500/15 text-[var(--zf-rose-300)]",
  };
}

export function KeyPortal() {
  const [tab, setTab] = useState<PortalTab>("status");

  // Key status state
  const [licenseKey, setLicenseKey] = useState("");
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusResult, setStatusResult] = useState<KeyStatusResult | null>(null);

  // Key recovery state
  const [email, setEmail] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendError, setResendError] = useState<string | null>(null);
  const [resendSuccess, setResendSuccess] = useState<string | null>(null);

  async function handleCheckStatus(e: FormEvent) {
    e.preventDefault();
    const trimmed = licenseKey.trim();
    if (!trimmed) {
      setStatusError("กรุณากรอก License Key ของคุณก่อนครับ");
      return;
    }
    setStatusLoading(true);
    setStatusError(null);
    setStatusResult(null);
    try {
      const resp = await fetch(`${SHOP_URL}/v1/shop/key-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ license_key: trimmed }),
      });
      const data = await resp.json().catch(() => null);
      if (!resp.ok || !data?.ok) {
        setStatusError(data?.detail || "ไม่พบ License Key นี้ หรือเซิร์ฟเวอร์ไม่ตอบสนอง");
        return;
      }
      setStatusResult(data as KeyStatusResult);
    } catch {
      setStatusError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ตรวจสอบคีย์ได้ กรุณาลองใหม่");
    } finally {
      setStatusLoading(false);
    }
  }

  async function handleResend(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || trimmed.length > 160 || !EMAIL_PATTERN.test(trimmed)) {
      setResendError("กรุณากรอกอีเมลที่ใช้สั่งซื้อให้ถูกต้อง");
      return;
    }
    setResendLoading(true);
    setResendError(null);
    setResendSuccess(null);
    try {
      const resp = await fetch(`${SHOP_URL}/v1/shop/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await resp.json().catch(() => null);
      if (!resp.ok || !data?.ok) {
        setResendError(data?.detail || "ส่งคำขอไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
        return;
      }
      setResendSuccess(
        data.message ||
          "หากอีเมลนี้มีคำสั่งซื้อที่ใช้งานได้ ระบบกำลังส่ง License Key ไปทางอีเมลให้แล้วครับ"
      );
    } catch {
      setResendError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่หรือทัก LINE @845lmspf");
    } finally {
      setResendLoading(false);
    }
  }

  const badge = statusResult ? statusBadgeMeta(statusResult.status) : null;
  const movesRemaining = statusResult
    ? Math.max(0, statusResult.move_limit - statusResult.moves_used)
    : 0;

  return (
    <div className="mx-auto max-w-[900px] px-5 py-10 sm:px-8 md:py-14">
      <h1 className="zf-h2 text-[clamp(2rem,1.5rem+2vw,3rem)]!">เช็กคีย์และกู้คีย์</h1>
      <p className="zf-lead">ดูวันหมดอายุและสิทธิ์ย้ายเครื่องที่เหลือ หรือให้ส่งคีย์เข้าอีเมลเดิมอีกครั้ง</p>

      <div role="tablist" aria-label="บริการจัดการคีย์" className="zf-segment mt-7">
        <button
          id="key-tab-status"
          type="button"
          role="tab"
          aria-selected={tab === "status"}
          aria-controls="key-panel-status"
          onClick={() => setTab("status")}
        >
          เช็กสถานะคีย์
        </button>
        <button
          id="key-tab-recover"
          type="button"
          role="tab"
          aria-selected={tab === "recover"}
          aria-controls="key-panel-recover"
          onClick={() => setTab("recover")}
        >
          ลืมคีย์ ส่งเข้าอีเมล
        </button>
      </div>

      {/* Panel 1: Check Key Status */}
      {tab === "status" && (
        <section
          id="key-panel-status"
          role="tabpanel"
          aria-labelledby="key-tab-status"
          className="zf-rim-card mt-4 rounded-[20px] p-6 sm:p-8"
        >
          <h2 className="text-lg font-bold text-[var(--zf-text)]">กรอก License Key เพื่อตรวจสอบสิทธิ์</h2>
          <p className="mt-1 text-xs text-[var(--zf-text-2)]">
            ระบบแสดงเฉพาะสถานะสิทธิ์และโควตาย้ายเครื่อง โดยไม่เปิดเผยข้อมูลส่วนตัวหรือรหัสเครื่องของคุณ
          </p>

          <form onSubmit={handleCheckStatus} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              aria-label="License Key สำหรับตรวจสอบสิทธิ์"
              maxLength={120}
              value={licenseKey}
              onChange={(e) => setLicenseKey(e.target.value)}
              placeholder="เช่น REELS-LIFE-XXXX-XXXX"
              className="flex-1 rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-4 sm:h-12 max-sm:min-h-12 font-mono text-base text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
            />
            <button
              type="submit"
              disabled={statusLoading}
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl px-6 text-sm font-bold zf-glow-btn disabled:opacity-60"
            >
              {statusLoading ? "กำลังตรวจสอบ..." : "ตรวจสอบคีย์"}
            </button>
          </form>

          {statusError && (
            <div role="alert" className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-[var(--zf-rose-200)]">
              {statusError}
            </div>
          )}

          {statusResult && badge && (
            <div className="mt-6 rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--zf-line)] pb-4">
                <div>
                  <p className="text-xs text-[var(--zf-text-3)]">คีย์ที่ตรวจสอบ</p>
                  <p className="mt-0.5 font-mono text-base font-bold text-[var(--zf-orange-text)]">
                    {statusResult.masked_key}
                  </p>
                </div>
                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${badge.cls}`}>
                  {badge.text}
                </span>
              </div>

              <dl className="mt-4 grid gap-3.5 text-sm sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-3.5">
                  <dt className="text-xs text-[var(--zf-text-3)]">ประเภทแพ็กเกจ</dt>
                  <dd className="mt-1 font-semibold text-[var(--zf-text)]">
                    {keyTypeLabel(statusResult.key_type, statusResult.duration_days, statusResult.product)}
                  </dd>
                </div>
                <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-3.5">
                  <dt className="text-xs text-[var(--zf-text-3)]">วันหมดอายุ</dt>
                  <dd className="mt-1 font-semibold text-[var(--zf-text)]">
                    {statusResult.key_type === "permanent"
                      ? "ไม่มีวันหมดอายุ (ตลอดชีพ)"
                      : statusResult.expires_at
                        ? formatThaiDateTime(statusResult.expires_at)
                        : "เริ่มนับเมื่อเปิดใช้งานครั้งแรก"}
                  </dd>
                </div>
                <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-3.5">
                  <dt className="text-xs text-[var(--zf-text-3)]">สถานะเครื่อง</dt>
                  <dd className="mt-1 font-semibold text-[var(--zf-text)]">
                    {statusResult.device_bound ? "ผูกใช้งานอยู่ 1 เครื่อง" : "ยังไม่ผูกเครื่อง (พร้อมเปิดใช้)"}
                  </dd>
                  {statusResult.activated && statusResult.first_activated_at && (
                    <p className="mt-1 text-xs text-[var(--zf-text-3)]">
                      เปิดใช้ครั้งแรก: {formatThaiDateTime(statusResult.first_activated_at)}
                    </p>
                  )}
                </div>
                <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-3.5">
                  <dt className="text-xs text-[var(--zf-text-3)]">
                    {statusResult.key_type === "trial"
                      ? "สิทธิ์ย้ายเครื่อง"
                      : `สิทธิ์ย้ายเครื่องเอง (${statusResult.move_window_days} วันล่าสุด)`}
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--zf-text)]">
                    {statusResult.key_type === "trial"
                      ? "ไม่รองรับการย้ายเครื่อง (รุ่นทดลอง)"
                      : statusResult.move_limit === 0
                        ? "ปิดการย้ายเครื่องเอง (ติดต่อแอดมิน)"
                        : `เหลือ ${movesRemaining} / ${statusResult.move_limit} ครั้ง`}
                  </dd>
                </div>
              </dl>

              {statusResult.can_renew && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-4 py-3">
                  {statusResult.product === "mobile" ? (
                    <>
                      <span className="text-xs font-medium text-[var(--zf-text)]">
                        คีย์แอปมือถือ Android ต้องต่ออายุผ่านแพ็กเกจ Mobile — ทัก LINE เพื่อขอรับลิงก์ต่ออายุสำหรับมือถือ
                      </span>
                      <a
                        href={LINE_SUPPORT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center rounded-[10px] px-4 text-xs font-bold zf-glow-btn"
                      >
                        ติดต่อต่ออายุทาง LINE
                      </a>
                    </>
                  ) : (
                    <>
                      <span className="text-xs font-medium text-[var(--zf-text)]">
                        ต้องการเพิ่มวันใช้งานหรืออัปเกรดเป็นขายขาด (฿999) โดยใช้คีย์เดิม?
                      </span>
                      <Link
                        href="/#pricing"
                        className="inline-flex min-h-11 items-center justify-center rounded-[10px] px-4 text-xs font-bold zf-glow-btn"
                      >
                        ต่ออายุ / อัปเกรดคีย์
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Panel 2: Resend Key to Email */}
      {tab === "recover" && (
        <section
          id="key-panel-recover"
          role="tabpanel"
          aria-labelledby="key-tab-recover"
          className="zf-rim-card mt-4 rounded-[20px] p-6 sm:p-8"
        >
          <h2 className="text-lg font-bold text-[var(--zf-text)]">ส่ง License Key ซ้ำเข้าอีเมลเดิม</h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--zf-text-2)]">
            กรอกอีเมลที่คุณกรอกไว้ตอนชำระเงินผ่าน Stripe หากมีคำสั่งซื้อที่ยังใช้งานได้ ระบบจะส่งรหัสคีย์ให้ทางอีเมลเดิมทันที (เพื่อความปลอดภัยจำกัดส่งซ้ำได้ 1 ครั้งทุก 10 นาที)
          </p>

          <form onSubmit={handleResend} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              aria-label="อีเมลที่ใช้ซื้อเพื่อรับ License Key"
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="flex-1 rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-4 sm:h-12 max-sm:min-h-12 text-base text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
            />
            <button
              type="submit"
              disabled={resendLoading}
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl px-6 text-sm font-bold zf-glow-btn disabled:opacity-60"
            >
              {resendLoading ? "กำลังส่ง..." : "ส่งคีย์เข้าอีเมล"}
            </button>
          </form>

          {resendError && (
            <div role="alert" className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-[var(--zf-rose-200)]">
              {resendError}
            </div>
          )}
          {resendSuccess && (
            <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-[var(--zf-emerald-200)]">
              {resendSuccess}
            </div>
          )}

          <p className="mt-5 text-xs text-[var(--zf-text-3)]">
            จำอีเมลตอนซื้อไม่ได้ หรือโอนจ่ายผ่าน PromptPay แล้วปิดหน้าจอก่อน? ติดต่อทีมงานพร้อมสลิปทาง{" "}
            <a
              href={LINE_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--zf-orange-text)] underline"
            >
              LINE Official @845lmspf
            </a>
          </p>
        </section>
      )}
    </div>
  );
}
