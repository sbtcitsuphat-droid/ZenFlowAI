import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { Navbar } from "../zenflow/components/Navbar";
import { TutorialSection } from "../zenflow/components/TutorialSection";
import {
  AI_QUOTA_PDF_URL,
  MANUAL_VERSION,
  assetUrl,
  DETAILS_PRICING_PDF_URL,
  FACEBOOK_PAGE_URL,
  INSTALLER_VERSION,
  LINE_SUPPORT_URL,
  MANUAL_PDF_URL,
  safeHref,
  SALES_SUMMARY_PDF_URL,
  SITE_URL,
  SUPPORT_GUIDE_PDF_URL,
} from "../zenflow/content";
import {
  ManualCategoryKey,
  ManualExplorer,
  ManualExplorerItem,
} from "./ManualExplorer";
import {
  InlineRun,
  MANUAL_CHAPTERS,
  MANUAL_OVERVIEW_IMAGE,
  ManualBlock,
  ManualChapter,
  ManualFigure,
} from "./manualData";

export const metadata: Metadata = {
  title: `คู่มือการใช้งาน ZenFlowAI ${MANUAL_VERSION} · ติดตั้งจนโพสต์คลิปแรก (72 หน้า)`,
  description:
    `คู่มือภาษาไทยฉบับสมบูรณ์ของ ZenFlowAI ${MANUAL_VERSION} (72 หน้า · บทที่ 00–11 + สรุปของใหม่ v1.7.35–v1.7.145 + Android v0.9.6) ตั้งแต่ติดตั้ง ซื้อ/ต่ออายุคีย์ในโปรแกรม Creative Studio 6 ขั้นตอน ZenMix รีมิกซ์ Policy Check ตรวจกฎแพลตฟอร์ม Auto Prompt Sets ผู้ช่วย AI Command Agent (Ctrl+.) ตรวจคำเคลม วางสินค้า Shopee ยกหน้า TSV แยกคิวโพสต์อิสระ Auto-save ร่าง เลือกโมเดล Google Flow พรีวิวเสียง BGM แคปชั่นล็อกชื่อสินค้าและแฮชแท็กหมวดหมู่ ปิด Settings Flow อัตโนมัติ Meta AI 10/15/20/30 วิ ปิดเสียงพูดใช้ BGM ปรับแต่งพรีเซนเตอร์ครบชุด เชื่อมมือถือ Wi-Fi รายงานยอดขาย Shopee & ยอดวิว Facebook จริง โพสต์กลุ่ม Facebook ไม่จำกัด สำรองฐานข้อมูล SQLite พร้อม Rollback และส่งข้อมูลทีมงาน 1 คลิก`,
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
            className="mr-2 inline-block font-mono text-xs font-bold text-[var(--zf-orange-text)]"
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
          <span key={idx} className="font-semibold text-[var(--zf-orange-text)]">
            {run.v}
          </span>
        );
      case "mono":
        return (
          <code
            key={idx}
            className="rounded bg-[var(--zf-ink)]/10 px-1.5 py-0.5 font-mono text-xs text-[var(--zf-silver)]"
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
            className="ml-1.5 inline-block rounded border border-[var(--zf-line-strong)] bg-[var(--zf-ink)]/5 px-1.5 py-0.5 font-mono text-[10px] text-[var(--zf-text-3)] align-middle"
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
            className="font-semibold text-[var(--zf-orange-text)] underline underline-offset-4 hover:opacity-85"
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
            <span className="font-mono text-sm font-extrabold text-[var(--zf-orange-text)]">Q</span>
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
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] font-mono text-xs font-bold text-[var(--zf-orange-text)]">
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
          className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--zf-text-2)] marker:text-[var(--zf-orange-ink)]"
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
                <tr key={rIdx} className="hover:bg-[var(--zf-ink)]/[0.02]">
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
              <span className="font-mono text-xs font-bold text-[var(--zf-orange-text)]">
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
              <span className="block font-mono text-sm font-extrabold text-[var(--zf-orange-text)]">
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
              <strong className="mr-2 text-[var(--zf-orange-text)]">{item.title}</strong>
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
              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--zf-text-2)] marker:text-[var(--zf-orange-ink)] sm:text-sm">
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
          className="rounded-2xl border border-[var(--zf-orange-line)] bg-[linear-gradient(135deg,rgba(255,107,0,0.14),var(--zf-fade-2))] p-5"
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

function runsToText(runs: InlineRun[]): string {
  return runs.map((r) => r.v).join(" ");
}

function collectChapterIndex(chapter: ManualChapter): {
  subheadings: string[];
  searchText: string;
  figureCount: number;
} {
  const subheadings: string[] = [];
  const parts: string[] = [chapter.no, chapter.title, chapter.summary];
  let figureCount = 0;

  function walk(blocks: ManualBlock[]) {
    for (const block of blocks) {
      switch (block.kind) {
        case "h3":
        case "h4": {
          const t = runsToText(block.runs).trim();
          if (t) {
            subheadings.push(t);
            parts.push(t);
          }
          break;
        }
        case "p":
          parts.push(runsToText(block.runs));
          break;
        case "list":
          for (const item of block.items) parts.push(runsToText(item));
          break;
        case "figure":
          figureCount += 1;
          if (block.img.caption) parts.push(block.img.caption);
          if (block.img.alt) parts.push(block.img.alt);
          break;
        case "table":
          parts.push(...block.headers);
          for (const row of block.rows) {
            for (const cell of row) parts.push(runsToText(cell.runs));
          }
          break;
        case "box":
          if (block.title) parts.push(block.title);
          walk(block.blocks);
          break;
        case "flow":
          for (const it of block.items) parts.push(it.title, it.desc);
          break;
        case "wizard":
          for (const it of block.items) parts.push(it.label);
          break;
        case "chips":
          parts.push(...block.items);
          break;
        case "menumap":
          for (const it of block.items) parts.push(it.title, runsToText(it.runs));
          break;
        case "news":
          for (const card of block.cards) {
            parts.push(card.title);
            for (const it of card.items) parts.push(runsToText(it));
          }
          break;
        case "grid":
          for (const col of block.cols) walk(col);
          break;
        case "end":
          parts.push(block.title);
          for (const p of block.paragraphs) parts.push(runsToText(p));
          break;
      }
    }
  }

  walk(chapter.blocks);
  return {
    subheadings,
    searchText: parts.join(" ").replace(/\s+/g, " ").trim(),
    figureCount,
  };
}

function resolveCategory(id: string): Exclude<ManualCategoryKey, "all"> {
  if (id === "about" || id === "whats-new" || id === "install" || id === "license" || id === "menu") {
    return "start";
  }
  if (id === "setup" || id === "create" || id === "batch" || id === "track" || id === "publish") {
    return "workflow";
  }
  return "support";
}

export default function ManualPage() {
  const pdfResources = [
    {
      title: `คู่มือฉบับเต็ม (72 หน้า)`,
      desc: "อธิบายครบทุกเมนูตั้งแต่ติดตั้งจนโพสต์จริง",
      href: assetUrl(MANUAL_PDF_URL),
      badge: "PDF หลัก",
    },
    {
      title: "สรุปโควตา AI & คลิป/วัน",
      desc: "เทียบความเร็วและโควตา Gemini / Flow / Meta AI",
      href: assetUrl(AI_QUOTA_PDF_URL),
      badge: "PDF โควตา",
    },
    {
      title: "รายละเอียด & ราคาแพ็กเกจ",
      desc: "เปรียบเทียบรุ่นทดลอง 3 วัน และแพ็กเกจ PRO",
      href: assetUrl(DETAILS_PRICING_PDF_URL),
      badge: "PDF ราคา",
    },
    {
      title: "สรุปความสามารถทั้งหมด",
      desc: "ภาพรวมฟีเจอร์เด่นและช่องทางที่รองรับ",
      href: assetUrl(SALES_SUMMARY_PDF_URL),
      badge: "PDF ภาพรวม",
    },
    {
      title: "วิธีส่งเคส Error ให้ทีมงาน",
      desc: "ขั้นตอนตรวจเครื่องและส่งข้อมูลใน 1 คลิก",
      href: assetUrl(SUPPORT_GUIDE_PDF_URL),
      badge: "PDF ช่วยเหลือ",
    },
  ];

  const explorerChapters: ManualExplorerItem[] = MANUAL_CHAPTERS.map((c) => {
    const indexed = collectChapterIndex(c);
    return {
      id: c.id,
      no: c.no,
      title: c.title,
      summary: c.summary,
      category: resolveCategory(c.id),
      subheadings: indexed.subheadings,
      searchText: indexed.searchText,
      figureCount: indexed.figureCount,
      node: (
        <section key={c.id} id={c.id} className="scroll-mt-24">
          <div className="flex items-start gap-4 rounded-2xl border border-[var(--zf-line)] border-l-4 border-l-[var(--zf-orange)] bg-[var(--zf-surface)] px-5 py-4">
            <span className="font-mono text-2xl font-extrabold text-[var(--zf-orange-ink)] sm:text-3xl">
              {c.no}
            </span>
            <div>
              <h2 className="text-xl font-extrabold sm:text-2xl">{c.title}</h2>
              {c.summary && (
                <p className="mt-1 text-xs text-[var(--zf-text-2)] sm:text-sm">{c.summary}</p>
              )}
            </div>
          </div>

          <article className="mt-4 space-y-4 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-5 sm:p-6">
            {c.blocks.map((block, idx) => renderBlock(block, idx))}
          </article>
        </section>
      ),
    };
  });

  return (
    <div className="min-h-screen bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <FlashBanner />
      <Navbar />

      <main className="mx-auto max-w-[1160px] px-5 pb-24 pt-24 sm:px-6 md:pt-28 lg:pb-20">
        <header className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--zf-orange-ink)]">
              USER MANUAL · ฉบับภาษาไทย · {MANUAL_VERSION} · ธันวาคม 2569
            </p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">คู่มือการใช้งาน ZenFlowAI</h1>
            <p className="mt-4 text-sm leading-relaxed text-[var(--zf-text-2)] sm:text-base">
              เข้าใจง่ายกว่าเดิมสำหรับมือใหม่และผู้ใช้ประจำ — เริ่มดู{" "}
              <strong className="font-semibold text-[var(--zf-text)]">วิดีโอสอนสั้น 4 นาที</strong>{" "}
              เลือกอ่านคู่มือทีละบทแบบไม่ลายตา หรือค้นหาหัวข้อที่ต้องการ (เช่น{" "}
              <code className="rounded bg-[var(--zf-ink)]/10 px-1.5 py-0.5 font-mono text-xs text-[var(--zf-silver)]">
                Ctrl+.
              </code>{" "}
              <code className="rounded bg-[var(--zf-ink)]/10 px-1.5 py-0.5 font-mono text-xs text-[var(--zf-silver)]">
                Shopee
              </code>{" "}
              <code className="rounded bg-[var(--zf-ink)]/10 px-1.5 py-0.5 font-mono text-xs text-[var(--zf-silver)]">
                Wi-Fi
              </code>
              ) ได้ทันทีบนหน้านี้
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#video-tutorial"
                className="inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-bold zf-glow-btn"
              >
                ▶ ดูวิดีโอสอน (เริ่มจากคลิปมือใหม่ 4 นาที)
              </a>
              <a
                href={assetUrl(MANUAL_PDF_URL)}
                download
                className="inline-flex h-12 items-center justify-center rounded-xl px-5 text-sm font-semibold zf-ghost-btn"
              >
                ⬇ ดาวน์โหลดคู่มือ PDF (72 หน้า · {MANUAL_VERSION})
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--zf-text-2)]">
              <Link
                href="/#download"
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--zf-orange-text)] hover:underline"
              >
                <span>ดาวน์โหลดโปรแกรม ({INSTALLER_VERSION})</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span aria-hidden="true" className="text-[var(--zf-text-3)]">
                ·
              </span>
              <a
                href={LINE_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--zf-text)] hover:underline"
              >
                <span>ติดปัญหา? ติดต่อทีมงาน LINE @845lmspf ↗</span>
              </a>
              <span aria-hidden="true" className="text-[var(--zf-text-3)]">
                ·
              </span>
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--zf-text)] hover:underline"
              >
                <span>เพจ Facebook ทางการ ↗</span>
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

        {/* Clean PDF Resource Shelf */}
        <section
          aria-labelledby="pdf-shelf-heading"
          className="mt-8 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)]/80 p-4 sm:p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="pdf-shelf-heading" className="text-xs font-bold uppercase tracking-wider text-[var(--zf-text-2)]">
              คลังเอกสาร PDF ดาวน์โหลดฟรี (5 ฉบับ)
            </h2>
            <span className="text-[11px] text-[var(--zf-text-3)]">คลิกเพื่อดาวน์โหลดไฟล์ PDF เก็บไว้อ่านออฟไลน์</span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {pdfResources.map((pdf) => (
              <a
                key={pdf.title}
                href={pdf.href}
                download
                className="group flex flex-col justify-between rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)]/65 p-3 transition-colors hover:border-[var(--zf-orange-line)] hover:bg-[var(--zf-surface-2)]"
              >
                <div>
                  <span className="inline-block rounded bg-[var(--zf-orange-soft)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--zf-orange-text)]">
                    {pdf.badge}
                  </span>
                  <p className="mt-1.5 text-xs font-bold text-[var(--zf-text)] group-hover:text-[var(--zf-orange-text)]">
                    {pdf.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--zf-text-3)]">{pdf.desc}</p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--zf-orange-text)]">
                  ดาวน์โหลด PDF ↓
                </span>
              </a>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <TutorialSection compact />
        </div>

        <ManualExplorer chapters={explorerChapters} appVersion={MANUAL_VERSION} />
      </main>

      <footer className="border-t border-[var(--zf-line)] bg-[var(--zf-surface)]/50 py-8">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--zf-text-3)] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-bold italic text-[var(--zf-silver)]">
              ZenFlow<span className="text-[var(--zf-orange-text)]">AI</span>
            </span>
            <span>· คู่มือการใช้งาน ZenFlowAI {MANUAL_VERSION}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--zf-text)]">
              นโยบายความเป็นส่วนตัว
            </Link>
            <Link href="/terms" className="hover:text-[var(--zf-text)]">
              ข้อกำหนดการใช้งาน
            </Link>
            <span>© {new Date().getFullYear()} ZenFlowAI. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
