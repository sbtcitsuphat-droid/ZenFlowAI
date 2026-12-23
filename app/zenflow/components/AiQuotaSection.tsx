"use client";

import { useState } from "react";
import {
  AI_ACCOUNT_STRATEGIES,
  AI_PROVIDER_PLANS,
  AI_QUOTA_PDF_URL,
  AI_ROLE_SPECS,
  assetUrl,
  FLOW_CLIP_QUOTAS,
} from "../content";
import { Reveal } from "./Reveal";

type QuotaTabId = "daily" | "plans" | "strategy";

const TABS: { id: QuotaTabId; label: string }[] = [
  { id: "daily", label: "ประมาณการคลิป/วัน (Google Flow)" },
  { id: "plans", label: "สรุปแพ็กเกจทั้ง 4 ค่าย (THB)" },
  { id: "strategy", label: "แนวทางจัดหลายบัญชีให้คุ้ม" },
];

export function AiQuotaSection() {
  const [activeTab, setActiveTab] = useState<QuotaTabId>("daily");

  return (
    <section
      id="ai-quota"
      className="scroll-mt-24 mx-auto max-w-[1160px] px-5 pt-16 sm:px-6 md:pt-24"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Reveal index={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-3 py-1 text-xs font-bold text-[var(--zf-orange-text)]">
              <span>ข้อมูลจากหน้าเว็บทางการ · อัปเดต 13 ธ.ค. 2569</span>
            </div>
          </Reveal>
          <Reveal index={1}>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-4xl">
              โควตาเครดิต AI และประมาณการคลิปต่อวัน
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-3 text-base leading-relaxed text-[var(--zf-text-2)]">
              เช็กจำนวนเครดิตจริงของ Google Flow, Gemini, Meta AI และ ChatGPT
              เพื่อวางแผนจำนวนบัญชีให้พอดีกับเป้าหมายคลิปต่อวันใน ZenFlowAI
            </p>
          </Reveal>
        </div>

        <Reveal index={2}>
          <a
            href={assetUrl(AI_QUOTA_PDF_URL)}
            download
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold zf-ghost-btn"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>ดาวน์โหลดสรุปโควตา AI (PDF · 3 หน้า)</span>
          </a>
        </Reveal>
      </div>

      {/* 4 AI Role Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AI_ROLE_SPECS.map((role, idx) => (
          <Reveal key={role.id} index={idx} staggerMs={90} className="h-full">
            <article
              className={`h-full rounded-2xl border p-5 transition-colors ${
                role.highlight
                  ? "border-[var(--zf-orange-line)] bg-gradient-to-b from-[var(--zf-orange-soft)]/50 to-[var(--zf-surface)]"
                  : "border-[var(--zf-line)] bg-[var(--zf-surface)]"
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--zf-orange-text)]">
                {role.tag}
              </p>
              <h3 className="mt-1 text-base font-extrabold text-[var(--zf-text)]">
                {role.roleTitle}
              </h3>
              <p className="font-mono text-[11px] text-[var(--zf-text-3)]">{role.name}</p>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--zf-text-2)]">
                {role.summary}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Interactive Tabs */}
      <div className="mt-8 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-5 sm:p-6">
        <div
          className="flex flex-wrap gap-2 border-b border-[var(--zf-line)] pb-4"
          role="tablist"
          aria-label="รายละเอียดโควตา AI"
        >
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                id={`quota-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`quota-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? "bg-[var(--zf-orange)] text-[#09090b] shadow-[0_0_18px_rgba(255,107,0,0.3)]"
                    : "border border-[var(--zf-line)] bg-[var(--zf-bg)]/70 text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "daily" && (
          <div id="quota-panel-daily" role="tabpanel" aria-labelledby="quota-tab-daily" className="mt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--zf-text-3)]">
              <span>
                สูตรจริงของ Google Flow (Omni 1.2 Flash):{" "}
                <strong className="text-[var(--zf-text)]">10 วิ 720p = 30 เครดิต</strong> ·{" "}
                <strong className="text-[var(--zf-orange-text)]">15 วิ 720p = 60 เครดิต</strong> ·{" "}
                <strong className="text-[var(--zf-text)]">โหลด 720p ฟรี 0 เครดิต</strong>
              </span>
              <span className="font-mono">คำนวณต่อ 1 บัญชี (50/วัน ไม่ทบ + โควตาเดือน)</span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[var(--zf-line)]">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[var(--zf-surface-2)] text-[var(--zf-orange-text)]">
                  <tr>
                    <th className="px-4 py-3 font-bold">แพ็กเกจ Google Flow</th>
                    <th className="px-4 py-3 font-bold">ราคา/เดือน</th>
                    <th className="px-4 py-3 font-bold">เครดิตที่ได้รับ</th>
                    <th className="px-4 py-3 font-bold">คลิป 15 วิ @ 720p</th>
                    <th className="px-4 py-3 font-bold">คลิป 10 วิ @ 720p</th>
                    <th className="px-4 py-3 font-bold">คลิป 360p / Veo Lite 8 วิ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--zf-line)] text-[var(--zf-text-2)]">
                  {FLOW_CLIP_QUOTAS.map((row) => (
                    <tr key={row.plan} className="hover:bg-[var(--zf-bg)]/40">
                      <td className="px-4 py-3 font-bold text-[var(--zf-text)]">{row.plan}</td>
                      <td className="px-4 py-3 font-mono text-xs text-[var(--zf-silver)]">
                        {row.priceText}
                      </td>
                      <td className="px-4 py-3 text-xs">{row.poolText}</td>
                      <td className="px-4 py-3 font-semibold text-[var(--zf-orange-text)]">
                        {row.clips15s720p}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[var(--zf-emerald-400)]">
                        {row.clips10s720p}
                      </td>
                      <td className="px-4 py-3 text-xs">{row.clipsLowOrVeo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)]/60 p-3.5 text-xs leading-relaxed text-[var(--zf-text-2)]">
                <strong className="text-[var(--zf-text)]">Meta AI (Vibes):</strong> Free (฿0)
                มีเพดานรายวัน · Core ฿139/ด. · Premium ฿539/ด. (ไม่เปิดเผยจำนวนครั้งตายตัว) โดย
                ZenFlowAI ใช้ <strong className="text-[var(--zf-text)]">1 คำสั่ง/คลิป</strong>{" "}
                สำหรับ 10 วิ และ <strong className="text-[var(--zf-text)]">2 คำสั่ง/คลิป</strong>{" "}
                สำหรับ 15/20 วิ เมื่อเต็มระบบสลับบัญชี/ไป Flow ให้อัตโนมัติ
              </div>
              <div className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)]/60 p-3.5 text-xs leading-relaxed text-[var(--zf-text-2)]">
                <strong className="text-[var(--zf-text)]">ChatGPT &amp; Gemini Web:</strong>{" "}
                ใน ZenFlowAI ใช้ <strong className="text-[var(--zf-text)]">ChatGPT</strong>{" "}
                สร้างเฉพาะรูปโฆษณา 9:16 (1 ภาพ/งาน · งานคลิปไม่เสียโควตา ChatGPT) ส่วนคิดบทและปกใช้{" "}
                <strong className="text-[var(--zf-emerald-400)]">Gemini API ฟรีหลายคีย์</strong>{" "}
                และสลับอัตโนมัติเมื่อเต็ม
              </div>
            </div>
          </div>
        )}

        {activeTab === "plans" && (
          <div
            id="quota-panel-plans"
            role="tabpanel"
            aria-labelledby="quota-tab-plans"
            className="mt-5 overflow-x-auto rounded-xl border border-[var(--zf-line)]"
          >
            <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[var(--zf-surface-2)] text-[var(--zf-orange-text)]">
                <tr>
                  <th className="px-4 py-3 font-bold">ผู้ให้บริการ AI</th>
                  <th className="px-4 py-3 font-bold">แพ็กเกจที่มี</th>
                  <th className="px-4 py-3 font-bold">ราคาหน้าเว็บ (THB / USD*)</th>
                  <th className="px-4 py-3 font-bold">รายละเอียดโควตาตามหน้าเว็บทางการ</th>
                  <th className="px-4 py-3 font-bold">การใช้ร่วมกับ ZenFlowAI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--zf-line)] text-[var(--zf-text-2)]">
                {AI_PROVIDER_PLANS.map((item) => (
                  <tr key={item.service} className="hover:bg-[var(--zf-bg)]/40">
                    <td className="px-4 py-3 font-bold text-[var(--zf-text)]">{item.service}</td>
                    <td className="px-4 py-3 text-xs">{item.tier}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--zf-orange-text)]">
                      {item.priceText}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed">{item.limitsText}</td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-[var(--zf-emerald-300)]/90">
                      {item.zenflowNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "strategy" && (
          <div
            id="quota-panel-strategy"
            role="tabpanel"
            aria-labelledby="quota-tab-strategy"
            className="mt-5 grid gap-4 md:grid-cols-3"
          >
            {AI_ACCOUNT_STRATEGIES.map((card) => (
              <article
                key={card.id}
                className={`rounded-xl border p-5 ${
                  card.accent === "green"
                    ? "border-emerald-500/35 bg-emerald-500/[0.05]"
                    : card.accent === "orange"
                      ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)]/45"
                      : "border-[var(--zf-line)] bg-[var(--zf-bg)]/60"
                }`}
              >
                <span className="inline-block rounded-full border border-[var(--zf-ink)]/15 bg-[var(--zf-sunk)]/30 px-2.5 py-0.5 text-[11px] font-bold text-[var(--zf-orange-text)]">
                  {card.badge}
                </span>
                <h3 className="mt-2.5 text-base font-extrabold text-[var(--zf-text)]">
                  {card.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[var(--zf-text-3)]">{card.target}</p>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--zf-text-2)]">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--zf-orange)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
