import type { Metadata } from "next";
import Image from "next/image";
import { FlashBanner } from "../zenflow/components/FlashBanner";
import { Icon, type IconName } from "../zenflow/components/Icon";
import { Navbar } from "../zenflow/components/Navbar";
import { SiteFooter } from "../zenflow/components/SiteFooter";
import { TutorialSection } from "../zenflow/components/TutorialSection";
import {
  AI_QUOTA_PDF_URL,
  MANUAL_VERSION,
  assetUrl,
  DETAILS_PRICING_PDF_URL,
  INSTALLER_VERSION,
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
            className={`mx-0.5 inline-block rounded-md px-2 py-0.5 text-sm font-semibold ${
              run.o
                ? "border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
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
            className="ml-1.5 inline-block rounded bg-[var(--zf-orange-soft)] px-1.5 py-0.5 text-xs font-semibold text-[var(--zf-orange-text)] align-middle"
          >
            {run.v}
          </span>
        );
      case "ver":
        return (
          <span
            key={idx}
            className="ml-1.5 inline-block rounded border border-[var(--zf-line-strong)] bg-[var(--zf-ink)]/5 px-1.5 py-0.5 font-mono text-xs text-[var(--zf-text-3)] align-middle"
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
        <p key={key} className="text-base leading-[1.75] text-[var(--zf-text-2)]">
          {renderRuns(block.runs)}
        </p>
      );
    case "list":
      if (block.ordered) {
        return (
          <ol key={key} className="space-y-2.5 text-base leading-[1.75] text-[var(--zf-text-2)]">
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
          className="list-disc space-y-1.5 pl-5 text-base leading-[1.75] text-[var(--zf-text-2)] marker:text-[var(--zf-orange-text)]"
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
      const icon: IconName = block.tone === "warn" ? "warn" : block.tone === "tip" ? "bulb" : "info";
      return (
        <div key={key} className={`rounded-xl border px-4 py-3.5 ${style}`}>
          {block.title && (
            <p className="mb-1.5 flex items-start gap-2 text-base font-semibold text-[var(--zf-text)]">
              <Icon name={icon} className="mt-0.5 h-5 w-5 text-[var(--zf-orange-text)]" />
              {block.title}
            </p>
          )}
          <div className="space-y-2">{block.blocks.map((b, i) => renderBlock(b, i))}</div>
        </div>
      );
    }
    case "flow":
      return (
        <div key={key} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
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
        <div key={key} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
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
              className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)]/65 p-4"
            >
              <h4 className="mb-2 text-sm font-bold text-[var(--zf-text)]">{card.title}</h4>
              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--zf-text-2)] marker:text-[var(--zf-orange-text)] sm:text-sm">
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
          className="rounded-2xl border border-[var(--zf-orange-line)] bg-[linear-gradient(135deg,rgba(249,115,22,0.14),var(--zf-fade-2))] p-5"
        >
          <h3 className="text-base font-bold text-[var(--zf-text)]">{block.title}</h3>
          <div className="mt-2 space-y-2 text-base leading-[1.75] text-[var(--zf-text-2)]">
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
    },
    {
      title: "สรุปโควตา AI & คลิป/วัน",
      desc: "เทียบความเร็วและโควตา Gemini / Flow / Meta AI",
      href: assetUrl(AI_QUOTA_PDF_URL),
    },
    {
      title: "รายละเอียด & ราคาแพ็กเกจ",
      desc: "เปรียบเทียบรุ่นทดลอง 3 วัน และแพ็กเกจ PRO",
      href: assetUrl(DETAILS_PRICING_PDF_URL),
    },
    {
      title: "สรุปความสามารถทั้งหมด",
      desc: "ภาพรวมฟีเจอร์เด่นและช่องทางที่รองรับ",
      href: assetUrl(SALES_SUMMARY_PDF_URL),
    },
    {
      title: "วิธีส่งเคส Error ให้ทีมงาน",
      desc: "ขั้นตอนตรวจเครื่องและส่งข้อมูลใน 1 คลิก",
      href: assetUrl(SUPPORT_GUIDE_PDF_URL),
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
          <div className="flex items-start gap-4 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] px-5 py-4">
            <span className="text-2xl font-bold text-[var(--zf-orange-text)] sm:text-3xl">
              {c.no}
            </span>
            <div>
              <h2 className="text-xl font-bold leading-snug sm:text-2xl">{c.title}</h2>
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

      <main className="mx-auto max-w-[1640px] px-5 pb-20 pt-8 sm:px-8 md:pt-12">
        <header className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h1 className="zf-h2 text-[clamp(2rem,1.5rem+2vw,3rem)]!">คู่มือ<span className="whitespace-nowrap">การใช้งาน</span> ZenFlowAI</h1>
            <p className="zf-lead">
              มือใหม่เริ่มจากวิดีโอสอน 4 นาที แล้วเลือกอ่านทีละบท หรือค้นหาเรื่องที่ติดได้ในหน้านี้
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#manual-reader" className="zf-btn zf-glow-btn">
                เริ่มอ่านคู่มือ
              </a>
              <a href="#video-tutorial" className="zf-btn zf-ghost-btn">
                ดูวิดีโอสอน
              </a>
            </div>
            <p className="mt-3 text-sm text-[var(--zf-text-3)]">
              คู่มือรุ่น {MANUAL_VERSION} ธันวาคม 2569 โปรแกรมล่าสุด {INSTALLER_VERSION}
            </p>
          </div>

          <Image
            src={assetUrl(MANUAL_OVERVIEW_IMAGE.src)}
            alt={MANUAL_OVERVIEW_IMAGE.alt}
            width={MANUAL_OVERVIEW_IMAGE.w}
            height={MANUAL_OVERVIEW_IMAGE.h}
            priority
            className="h-auto w-full rounded-2xl border border-[var(--zf-line)]"
          />
        </header>

        <details className="zf-fold mt-8 rounded-[20px] border border-[var(--zf-line)] bg-[var(--zf-surface)] px-5 sm:px-6">
          <summary className="text-lg">
            ดาวน์โหลดเอกสาร PDF ({pdfResources.length} ฉบับ)
            <Icon name="down" />
          </summary>
          <ul className="grid gap-x-10 pb-4 md:grid-cols-2">
            {pdfResources.map((pdf) => (
              <li key={pdf.title} className="border-t border-[var(--zf-line)]">
                <a href={pdf.href} download className="group flex min-h-14 items-center gap-4 py-3.5">
                  <span className="flex-1">
                    <span className="block text-base font-semibold group-hover:text-[var(--zf-orange-text)]">{pdf.title}</span>
                    <span className="block text-sm text-[var(--zf-text-2)]">{pdf.desc}</span>
                  </span>
                  <Icon name="download" className="h-5 w-5 text-[var(--zf-orange-text)]" />
                </a>
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-10">
          <TutorialSection compact />
        </div>

        <ManualExplorer chapters={explorerChapters} appVersion={MANUAL_VERSION} />
      </main>

      <SiteFooter />
    </div>
  );
}
