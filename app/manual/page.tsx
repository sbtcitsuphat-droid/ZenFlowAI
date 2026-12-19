import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { Navbar } from "../zenflow/components/Navbar";
import { TepylixBadge } from "../zenflow/components/TepylixBadge";
import { TutorialSection } from "../zenflow/components/TutorialSection";
import {
  AI_QUOTA_PDF_URL,
  APP_VERSION,
  assetUrl,
  DETAILS_PRICING_PDF_URL,
  INSTALLER_VERSION,
  LINE_SUPPORT_URL,
  MANUAL_PDF_URL,
  safeHref,
  SALES_SUMMARY_PDF_URL,
  SITE_URL,
  SUPPORT_GUIDE_PDF_URL,
} from "../zenflow/content";
import {
  InlineRun,
  MANUAL_CHAPTERS,
  MANUAL_OVERVIEW_IMAGE,
  ManualBlock,
  ManualFigure,
} from "./manualData";

export const metadata: Metadata = {
  title: `คู่มือการใช้งาน ZenFlowAI ${APP_VERSION} · ติดตั้งจนโพสต์คลิปแรก (70 หน้า)`,
  description:
    `คู่มือภาษาไทยฉบับสมบูรณ์ของ ZenFlowAI ${APP_VERSION} (70 หน้า · บทที่ 00–11 + สรุปของใหม่ v1.7.35–v1.7.121 + Android v0.9.6) ตั้งแต่ติดตั้ง ซื้อ/ต่ออายุคีย์ในโปรแกรม ผู้ช่วย AI Command Agent (Ctrl+J) Auto-save ร่าง Meta AI 10/15/20/30 วิ ปิดเสียงพูดใช้ BGM ปรับแต่งพรีเซนเตอร์ครบชุด + เจนรูป 1 คลิก เชื่อมมือถือ Wi-Fi อัตโนมัติหลังเสียบ USB รายงานยอดขายตารางคำสั่งซื้อ Shopee & ยอดวิว Facebook จริง โพสต์กลุ่ม Facebook ไม่จำกัด เมนูโพสต์คลิป/รูปที่มีแล้ว Setup Wizard Ctrl+K และส่งข้อมูลทีมงาน 1 คลิก`,
  alternates: { canonical: `${SITE_URL}/manual` },
};

function renderRuns(runs: InlineRun[]) {
  return runs.map((run, idx) => {
    switch (run.t) {
      case "text":
        return <span key={idx}>{run.v}</span>;
      case "k":
        return (
          <span
            key={idx}
            className="mr-2 inline-block font-mono text-xs font-bold text-[var(--zf-orange-hi)]"
          >
            {run.v}
          </span>
        );
      case "bold":
        return (
          <strong key={idx} className="font-semibold text-[var(--zf-text)]">
            {run.v}
          </strong>
        );
      case "ui":
        return (
          <span
            key={idx}
            className={`mx-0.5 inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${
              run.o
                ? "bg-[var(--zf-orange)] text-[#09090b]"
                : "border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] text-[var(--zf-text)]"
            }`}
          >
            {run.v}
          </span>
        );
      case "path":
        return (
          <span key={idx} className="font-semibold text-[var(--zf-orange-hi)]">
            {run.v}
          </span>
        );
      case "mono":
        return (
          <code
            key={idx}
            className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[var(--zf-silver)]"
          >
            {run.v}
          </code>
        );
      case "badge":
        return (
          <span
            key={idx}
            className="ml-1.5 inline-block rounded bg-[var(--zf-orange)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#09090b] align-middle"
          >
            {run.v}
          </span>
        );
      case "ver":
        return (
          <span
            key={idx}
            className="ml-1.5 inline-block rounded border border-[var(--zf-line-strong)] bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[var(--zf-text-3)] align-middle"
          >
            {run.v}
          </span>
        );
      case "link": {
        const cleanHref = safeHref(run.href);
        const isExternal = cleanHref.startsWith("https://");
        return (
          <a
            key={idx}
            href={cleanHref}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="font-semibold text-[var(--zf-orange-hi)] underline underline-offset-4 hover:opacity-85"
          >
            {run.v}
          </a>
        );
      }
    }
  });
}

function FigureView({ img }: { img: ManualFigure }) {
  const wrapClass =
    img.sizeMode === "narrow"
      ? "mx-auto w-full max-w-[340px]"
      : img.sizeMode === "mid"
        ? "mx-auto w-full max-w-[680px]"
        : "w-full";

  return (
    <figure className={wrapClass}>
      <Image
        src={assetUrl(img.src)}
        alt={img.alt || img.caption}
        width={img.w}
        height={img.h}
        loading="lazy"
        style={{ aspectRatio: `${img.w} / ${img.h}` }}
        className="h-auto w-full rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] shadow-lg"
      />
      {img.caption && (
        <figcaption className="mt-2 text-center text-xs text-[var(--zf-text-3)]">
          {img.caption}
        </figcaption>
      )}
    </figure>
  );
}

function renderBlock(block: ManualBlock, key: number) {
  switch (block.kind) {
    case "h3":
      return (
        <h3
          key={key}
          className="mt-6 border-b border-[var(--zf-line)] pb-2 text-lg font-bold text-[var(--zf-text)] first:mt-0"
        >
          {renderRuns(block.runs)}
        </h3>
      );
    case "h4":
      return (
        <h4
          key={key}
          className="mt-5 flex items-baseline gap-2 text-base font-bold text-[var(--zf-text)]"
        >
          {block.faq && (
            <span className="font-mono text-sm font-extrabold text-[var(--zf-orange-hi)]">Q</span>
          )}
          <span>{renderRuns(block.runs)}</span>
        </h4>
      );
    case "p":
      return (
        <p key={key} className="text-sm leading-relaxed text-[var(--zf-text-2)]">
          {renderRuns(block.runs)}
        </p>
      );
    case "list":
      if (block.ordered) {
        return (
          <ol key={key} className="space-y-2.5 text-sm leading-relaxed text-[var(--zf-text-2)]">
            {block.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] font-mono text-xs font-bold text-[var(--zf-orange-hi)]">
                  {idx + 1}
                </span>
                <span className="min-w-0 flex-1">{renderRuns(item)}</span>
              </li>
            ))}
          </ol>
        );
      }
      return (
        <ul
          key={key}
          className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--zf-text-2)] marker:text-[var(--zf-orange)]"
        >
          {block.items.map((item, idx) => (
            <li key={idx}>{renderRuns(item)}</li>
          ))}
        </ul>
      );
    case "figure":
      return (
        <div key={key} className="py-1">
          <FigureView img={block.img} />
        </div>
      );
    case "table":
      return (
        <div
          key={key}
          className="overflow-x-auto rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)]/60"
        >
          <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
            {block.headers.length > 0 && (
              <thead>
                <tr className="border-b border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] text-[var(--zf-text)]">
                  {block.headers.map((h, i) => (
                    <th key={i} className="px-4 py-2.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-[var(--zf-line)]">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/[0.02]">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-2.5 align-top leading-relaxed ${
                        cell.tone === "ok"
                          ? "font-semibold text-[var(--zf-ok)]"
                          : cell.tone === "muted"
                            ? "text-[var(--zf-text-3)]"
                            : "text-[var(--zf-text-2)]"
                      }`}
                    >
                      {renderRuns(cell.runs)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "box": {
      const style =
        block.tone === "warn"
          ? "border-[#fb923c]/50 bg-[#ff6b00]/10"
          : block.tone === "tip"
            ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)]/70"
            : "border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)]/80";
      const icon = block.tone === "warn" ? "⚠️" : block.tone === "tip" ? "💡" : "ℹ️";
      return (
        <div key={key} className={`rounded-xl border px-4 py-3.5 ${style}`}>
          {block.title && (
            <p className="mb-1.5 text-sm font-bold text-[var(--zf-text)]">
              {icon} {block.title}
            </p>
          )}
          <div className="space-y-2">{block.blocks.map((b, i) => renderBlock(b, i))}</div>
        </div>
      );
    }
    case "flow":
      return (
        <div key={key} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {block.items.map((item) => (
            <div
              key={item.num}
              className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)]/75 p-3.5"
            >
              <span className="font-mono text-xs font-bold text-[var(--zf-orange-hi)]">
                ขั้นที่ {item.num}
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--zf-text)]">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--zf-text-2)]">{item.desc}</p>
            </div>
          ))}
        </div>
      );
    case "wizard":
      return (
        <div key={key} className="grid gap-2.5 sm:grid-cols-5">
          {block.items.map((item) => (
            <div
              key={item.num}
              className="rounded-xl border border-[var(--zf-orange-line)]/50 bg-[var(--zf-surface-2)] px-3 py-2.5 text-xs"
            >
              <span className="block font-mono text-sm font-extrabold text-[var(--zf-orange-hi)]">
                {item.num}
              </span>
              <span className="font-medium text-[var(--zf-text)]">{item.label}</span>
            </div>
          ))}
        </div>
      );
    case "chips":
      return (
        <div key={key} className="flex flex-wrap gap-2">
          {block.items.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] px-3 py-1 text-xs font-medium text-[var(--zf-silver)]"
            >
              {chip}
            </span>
          ))}
        </div>
      );
    case "menumap":
      return (
        <div key={key} className="space-y-2">
          {block.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)]/55 px-3.5 py-2 text-sm text-[var(--zf-text-2)]"
            >
              <strong className="mr-2 text-[var(--zf-orange-hi)]">{item.title}</strong>
              {renderRuns(item.runs)}
            </div>
          ))}
        </div>
      );
    case "news":
      return (
        <div key={key} className="grid gap-4 md:grid-cols-2">
          {block.cards.map((card, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[var(--zf-line)] border-l-4 border-l-[var(--zf-orange)] bg-[var(--zf-surface-2)]/65 p-4"
            >
              <h4 className="mb-2 text-sm font-bold text-[var(--zf-text)]">{card.title}</h4>
              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--zf-text-2)] marker:text-[var(--zf-orange)] sm:text-sm">
                {card.items.map((it, j) => (
                  <li key={j}>{renderRuns(it)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "grid":
      return (
        <div
          key={key}
          className={
            block.variant === "side"
              ? "grid items-start gap-6 md:grid-cols-[260px_1fr]"
              : "grid items-start gap-6 md:grid-cols-2"
          }
        >
          {block.cols.map((col, idx) => (
            <div key={idx} className="min-w-0 space-y-3">
              {col.map((inner, j) => renderBlock(inner, j))}
            </div>
          ))}
        </div>
      );
    case "end":
      return (
        <div
          key={key}
          className="rounded-2xl border border-[var(--zf-orange-line)] bg-[linear-gradient(135deg,rgba(255,107,0,0.14),rgba(20,22,29,0.9))] p-5"
        >
          <h3 className="text-base font-bold text-[var(--zf-text)]">{block.title}</h3>
          <div className="mt-2 space-y-2 text-sm leading-relaxed text-[var(--zf-text-2)]">
            {block.paragraphs.map((p, idx) => (
              <p key={idx}>{renderRuns(p)}</p>
            ))}
          </div>
        </div>
      );
  }
}

export default function ManualPage() {
  return (
    <div className="min-h-screen bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />

      <main className="mx-auto max-w-[1160px] px-5 pb-20 pt-24 sm:px-6 md:pt-28">
        <header className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--zf-orange)]">
              USER MANUAL · ฉบับภาษาไทย · {APP_VERSION} · ธันวาคม 2569
            </p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">คู่มือการใช้งาน ZenFlowAI</h1>
            <p className="mt-4 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
              ตั้งแต่ติดตั้งจนโพสต์คลิปแรก อธิบายตามเมนูทีละขั้น สำหรับ Windows 10 / 11 (ฉบับสมบูรณ์{" "}
              {APP_VERSION} · 71 หน้า) ครอบคลุมวิดีโอ Meta AI 10/15/20/30 วิ, ปิดเสียงพูด AI ใช้เพลง BGM, ปรับแต่งพรีเซนเตอร์ครบชุด, รายงานยอดขาย Shopee Web &amp; ยอดวิว Facebook จริง, เชื่อมมือถือ Wi-Fi อัตโนมัติ 1 คลิก (Android v0.9.6), ซื้อ/ต่ออายุคีย์ในโปรแกรม, โพสต์กลุ่ม Facebook, ชุด Prompt, ตารางโพสต์รายวัน และส่งข้อมูลทีมงาน 1 คลิก
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#video-tutorial"
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm zf-glow-btn"
              >
                ▶ ดูวิดีโอสอนและคลิปทดสอบจริง
              </a>
              <a
                href={assetUrl(MANUAL_PDF_URL)}
                download
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                ดาวน์โหลดคู่มือ PDF (71 หน้า · {APP_VERSION})
              </a>
              <a
                href={assetUrl(AI_QUOTA_PDF_URL)}
                download
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                สรุปโควตา AI &amp; คลิป/วัน (PDF)
              </a>
              <a
                href={assetUrl(DETAILS_PRICING_PDF_URL)}
                download
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                รายละเอียด &amp; ราคา (PDF)
              </a>
              <a
                href={assetUrl(SALES_SUMMARY_PDF_URL)}
                download
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                สรุปความสามารถ (PDF)
              </a>
              <a
                href={assetUrl(SUPPORT_GUIDE_PDF_URL)}
                download
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                วิธีส่งเคส Error (PDF)
              </a>
              <Link
                href="/#download"
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                ดาวน์โหลดโปรแกรม ({INSTALLER_VERSION})
              </Link>
              <a
                href={LINE_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold zf-ghost-btn"
              >
                ติดต่อทีมงาน LINE @845lmspf
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[var(--zf-orange-line)]/50 bg-[var(--zf-surface)] p-1.5 shadow-xl">
              <Image
                src={assetUrl(MANUAL_OVERVIEW_IMAGE.src)}
                alt={MANUAL_OVERVIEW_IMAGE.alt}
                width={MANUAL_OVERVIEW_IMAGE.w}
                height={MANUAL_OVERVIEW_IMAGE.h}
                priority
                className="h-auto w-full rounded-xl"
              />
            </div>
          </div>
        </header>

        <div className="mt-10">
          <TutorialSection compact />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[270px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav
              aria-label="สารบัญคู่มือ"
              className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-4"
            >
              <p className="mb-2 text-xs font-bold text-[var(--zf-text-3)]">
                สารบัญ (71 หน้า · {APP_VERSION})
              </p>
              <ol className="space-y-1">
                {MANUAL_CHAPTERS.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="flex gap-2 rounded-lg px-2 py-1.5 text-sm text-[var(--zf-text-2)] hover:bg-[var(--zf-surface-2)] hover:text-[var(--zf-text)]"
                    >
                      <span className="w-5 shrink-0 font-mono font-bold text-[var(--zf-orange)]">
                        {c.no}
                      </span>
                      <span>{c.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 space-y-12">
            {MANUAL_CHAPTERS.map((c) => (
              <section key={c.id} id={c.id} className="scroll-mt-24">
                <div className="flex items-start gap-4 rounded-2xl border border-[var(--zf-line)] border-l-4 border-l-[var(--zf-orange)] bg-[var(--zf-surface)] px-5 py-4">
                  <span className="font-mono text-2xl font-extrabold text-[var(--zf-orange)] sm:text-3xl">
                    {c.no}
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold sm:text-2xl">{c.title}</h2>
                    <p className="mt-1 text-xs text-[var(--zf-text-2)] sm:text-sm">{c.summary}</p>
                  </div>
                </div>

                <article className="mt-4 space-y-4 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-5 sm:p-6">
                  {c.blocks.map((block, idx) => renderBlock(block, idx))}
                </article>
              </section>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--zf-line)] bg-[var(--zf-surface)]/50 py-8">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--zf-text-3)] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <TepylixBadge size="xs" />
            <span>· ผลิตภัณฑ์ในเครือ TEPYLIX (ZenFlowAI {APP_VERSION})</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--zf-text)]">
              นโยบายความเป็นส่วนตัว
            </Link>
            <Link href="/terms" className="hover:text-[var(--zf-text)]">
              ข้อกำหนดการใช้งาน
            </Link>
            <span>© {new Date().getFullYear()} TEPYLIX. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
