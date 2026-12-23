"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

export type ManualCategoryKey = "all" | "start" | "workflow" | "support";
export type ManualViewMode = "focus" | "all";

export interface ManualExplorerItem {
  id: string;
  no: string;
  title: string;
  summary: string;
  category: Exclude<ManualCategoryKey, "all">;
  subheadings: string[];
  searchText: string;
  figureCount: number;
  node: React.ReactNode;
}

interface ManualExplorerProps {
  chapters: ManualExplorerItem[];
  appVersion: string;
}

const CATEGORY_OPTIONS: { key: ManualCategoryKey; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "start", label: "เริ่มใช้งาน (00–04)" },
  { key: "workflow", label: "สร้างงาน & โพสต์ (05–08)" },
  { key: "support", label: "อัปเดต & แก้ปัญหา (09–11)" },
];

const QUICKSTART_STEPS: {
  step: string;
  chapterId: string;
  title: string;
  desc: string;
  badge: string;
}[] = [
  {
    step: "ก้าวที่ 1",
    chapterId: "install",
    title: "ติดตั้ง & ทดลองฟรี 3 วัน",
    desc: "ลงโปรแกรมบน Windows 10/11 เปิดใช้สิทธิ์ทดลองหรือใส่คีย์ PRO",
    badge: "บทที่ 01",
  },
  {
    step: "ก้าวที่ 2",
    chapterId: "setup",
    title: "ตั้งค่า AI & ช่องทางครั้งแรก",
    desc: "ใส่ Gemini Key ฟรี และเชื่อม Google Flow, Shopee, เพจ Facebook",
    badge: "บทที่ 04",
  },
  {
    step: "ก้าวที่ 3",
    chapterId: "create",
    title: "สร้างคลิปแรกใน 5 ขั้นตอน",
    desc: "วางลิงก์ Shopee เลือกรูป & AI แล้วส่งคิว (บันทึกร่างอัตโนมัติ)",
    badge: "บทที่ 05",
  },
  {
    step: "ก้าวที่ 4",
    chapterId: "help",
    title: "ติดปัญหา? กด Ctrl+. / ตรวจเครื่อง",
    desc: "ถามผู้ช่วย AI ภาษาไทย v2 (รองรับแป้นไทย) สั่งสแกนเครื่อง 6 จุด หรือส่งเคสทีมงาน 1 คลิก",
    badge: "บทที่ 10",
  },
];

function extractSnippet(text: string, query: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const idx = clean.toLowerCase().indexOf(query.toLowerCase());
  if (idx < 0) return clean.slice(0, 110) + (clean.length > 110 ? "…" : "");
  const start = Math.max(0, idx - 34);
  const end = Math.min(clean.length, idx + query.length + 76);
  return `${start > 0 ? "…" : ""}${clean.slice(start, end)}${end < clean.length ? "…" : ""}`;
}

export function ManualExplorer({ chapters, appVersion }: ManualExplorerProps) {
  const [viewMode, setViewMode] = useState<ManualViewMode>("focus");
  const [activeChapterId, setActiveChapterId] = useState<string>(chapters[0]?.id ?? "about");
  const [selectedCategory, setSelectedCategory] = useState<ManualCategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const readerTopRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<ManualCategoryKey, number> = {
      all: chapters.length,
      start: 0,
      workflow: 0,
      support: 0,
    };
    for (const ch of chapters) {
      counts[ch.category] += 1;
    }
    return counts;
  }, [chapters]);

  const filteredChapters = useMemo(() => {
    return chapters.filter((ch) => {
      if (selectedCategory !== "all" && ch.category !== selectedCategory) {
        return false;
      }
      if (!trimmedQuery) return true;
      return ch.searchText.toLowerCase().includes(trimmedQuery);
    });
  }, [chapters, selectedCategory, trimmedQuery]);

  // In focus mode, ensure there is always a valid visible chapter when filtered list is non-empty
  const effectiveActiveId = useMemo(() => {
    if (filteredChapters.length === 0) return "";
    if (filteredChapters.some((ch) => ch.id === activeChapterId)) {
      return activeChapterId;
    }
    return filteredChapters[0].id;
  }, [filteredChapters, activeChapterId]);

  const activeChapterIndex = filteredChapters.findIndex((ch) => ch.id === effectiveActiveId);
  const activeChapter =
    (activeChapterIndex >= 0 ? filteredChapters[activeChapterIndex] : null) ??
    chapters.find((ch) => ch.id === activeChapterId) ??
    chapters[0];
  const prevChapter = activeChapterIndex > 0 ? filteredChapters[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex >= 0 && activeChapterIndex < filteredChapters.length - 1
      ? filteredChapters[activeChapterIndex + 1]
      : null;

  function scrollToReader() {
    window.requestAnimationFrame(() => {
      const target = readerTopRef.current;
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  }

  function handleSelectChapter(id: string, opts?: { resetFilterIfMissing?: boolean; scroll?: boolean }) {
    const resetFilter = opts?.resetFilterIfMissing ?? true;
    const shouldScroll = opts?.scroll ?? true;
    if (resetFilter) {
      const targetChapter = chapters.find((c) => c.id === id);
      if (targetChapter && selectedCategory !== "all" && targetChapter.category !== selectedCategory) {
        setSelectedCategory("all");
      }
      if (trimmedQuery && targetChapter && !targetChapter.searchText.toLowerCase().includes(trimmedQuery)) {
        setSearchQuery("");
      }
    }
    setActiveChapterId(id);
    setIsMobileDrawerOpen(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
    if (shouldScroll) {
      if (viewMode === "all") {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          } else {
            scrollToReader();
          }
        });
      } else {
        scrollToReader();
      }
    }
  }

  // Deep-link sync on initial load & hashchange
  useEffect(() => {
    const syncHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) return;
      const matched = chapters.find((c) => c.id === rawHash);
      if (!matched) return;
      setSelectedCategory("all");
      setActiveChapterId(matched.id);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(matched.id) ?? readerTopRef.current;
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 96;
          window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
        }
      });
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [chapters]);

  // Keyboard shortcuts: "/" focuses manual search; Escape closes lightbox/drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxImage) {
          setLightboxImage(null);
          lastTriggerRef.current?.focus();
          return;
        }
        if (isMobileDrawerOpen) {
          setIsMobileDrawerOpen(false);
          return;
        }
      }
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImage, isMobileDrawerOpen]);

  // Lock background scroll when mobile drawer or lightbox is open
  useEffect(() => {
    if (!lightboxImage && !isMobileDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [lightboxImage, isMobileDrawerOpen]);

  // Scrollspy active chapter in "all" mode
  useEffect(() => {
    if (viewMode !== "all" || filteredChapters.length === 0) return;
    const elems = filteredChapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elems.length === 0) return;

    const visibleMap = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }
        let bestId = "";
        let bestRatio = -1;
        for (const [id, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActiveChapterId(bestId);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.1, 0.3, 0.6] }
    );

    for (const el of elems) observer.observe(el);
    return () => observer.disconnect();
  }, [viewMode, filteredChapters]);

  function handleProseClick(e: React.MouseEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const img = target.closest("img");
    if (!img || img.hasAttribute("data-no-zoom")) return;
    const src = img.getAttribute("src") || img.currentSrc;
    if (!src) return;
    lastTriggerRef.current = target;
    setLightboxImage({
      src,
      alt: img.getAttribute("alt") || "ภาพประกอบคู่มือ ZenFlowAI",
    });
  }

  const tocGroups: { key: Exclude<ManualCategoryKey, "all">; label: string; items: ManualExplorerItem[] }[] = [
    { key: "start" as const, label: "เริ่มใช้งาน", items: filteredChapters.filter((c) => c.category === "start") },
    { key: "workflow" as const, label: "สร้างงาน & โพสต์", items: filteredChapters.filter((c) => c.category === "workflow") },
    { key: "support" as const, label: "อัปเดต & แก้ปัญหา", items: filteredChapters.filter((c) => c.category === "support") },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="mt-10 space-y-8">
      {/* 4-Step Beginner Quickstart Strip */}
      <section aria-labelledby="manual-quickstart-heading" className="rounded-3xl border border-[var(--zf-orange-line)]/50 bg-[linear-gradient(135deg,rgba(255,107,0,0.09),var(--zf-fade-1))] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--zf-orange-text)]">
              ★ เส้นทางลัดสำหรับมือใหม่
            </span>
            <h2 id="manual-quickstart-heading" className="mt-1.5 text-lg font-extrabold text-[var(--zf-text)] sm:text-xl">
              ไม่ต้องอ่านรวดเดียว 72 หน้า — เริ่มตาม 4 ก้าวนี้ได้เลย
            </h2>
          </div>
          <span className="text-xs text-[var(--zf-text-3)]">คลิกการ์ดเพื่อเปิดบทที่ต้องการทันที</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {QUICKSTART_STEPS.map((item) => {
            const isCurrent = effectiveActiveId === item.chapterId && viewMode === "focus";
            return (
              <button
                key={item.chapterId}
                type="button"
                onClick={() => handleSelectChapter(item.chapterId)}
                className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  isCurrent
                    ? "border-[var(--zf-orange)] bg-[var(--zf-orange-soft)] shadow-[0_0_24px_rgba(255,107,0,0.16)]"
                    : "border-[var(--zf-line)] bg-[var(--zf-surface)]/90 hover:border-[var(--zf-orange-line)] hover:bg-[var(--zf-surface-2)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-[var(--zf-orange-text)]">
                      {item.step}
                    </span>
                    <span className="rounded-md border border-[var(--zf-line-strong)] bg-[var(--zf-ink)]/5 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--zf-text-3)]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-[var(--zf-text)] group-hover:text-[var(--zf-orange-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--zf-text-2)]">{item.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--zf-orange-text)]">
                  เปิดอ่านบทนี้ <span aria-hidden="true">→</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search + Category Filter + View Mode Toolbar */}
      <div
        ref={readerTopRef}
        id="manual-reader"
        className="scroll-mt-24 rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)]/95 p-4 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,calc(0.35*var(--zf-shade)))]"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <label htmlFor="manual-search-input" className="sr-only">
              ค้นหาเนื้อหาในคู่มือ
            </label>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[var(--zf-text-3)]"
            >
              🔍
            </span>
            <input
              ref={searchInputRef}
              id="manual-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='ค้นหาในคู่มือ เช่น "Ctrl+.", "Shopee", "ต่ออายุ", "คอมเมนต์", "Wi-Fi"... (กด /)'
              className="h-11 w-full rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] pl-10 pr-20 text-sm text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)] focus:border-[var(--zf-orange)] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg border border-[var(--zf-line)] bg-[var(--zf-surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
              >
                ล้าง
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--zf-text-3)] sm:inline-block">
                /
              </kbd>
            )}
          </div>

          {/* Focus Mode vs All Mode Switch */}
          <div
            role="group"
            aria-label="รูปแบบการแสดงคู่มือ"
            className="inline-flex shrink-0 items-center rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("focus")}
              aria-pressed={viewMode === "focus"}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === "focus"
                  ? "bg-[var(--zf-orange)] text-[#09090b]"
                  : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
              }`}
            >
              อ่านทีละบท (แนะนำ)
            </button>
            <button
              type="button"
              onClick={() => setViewMode("all")}
              aria-pressed={viewMode === "all"}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === "all"
                  ? "bg-[var(--zf-orange)] text-[#09090b]"
                  : "text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
              }`}
            >
              ดูยาวทั้งหมด ({filteredChapters.length})
            </button>
          </div>
        </div>

        {/* Category Pills + Result Summary */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--zf-line)] pt-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_OPTIONS.map((cat) => {
              const selected = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                    selected
                      ? "border-[var(--zf-orange)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                      : "border-[var(--zf-line)] bg-[var(--zf-surface-2)]/60 text-[var(--zf-text-2)] hover:border-[var(--zf-line-strong)] hover:text-[var(--zf-text)]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="font-mono text-[10px] opacity-80">({categoryCounts[cat.key]})</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[var(--zf-text-3)]">
            {trimmedQuery
              ? `พบ ${filteredChapters.length} บท ที่ตรงกับ "${searchQuery.trim()}" · คลิกภาพเพื่อขยายดูได้`
              : "เคล็ดลับ: คลิกรูปหน้าจอในคู่มือเพื่อขยายดูขนาดเต็มได้"}
          </p>
        </div>

        {/* Live Search Quick Jump Results */}
        {trimmedQuery && filteredChapters.length > 0 && (
          <div className="mt-3 grid gap-2 border-t border-[var(--zf-line)] pt-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredChapters.slice(0, 6).map((ch) => {
              const isSelected = effectiveActiveId === ch.id;
              const matchedHeading = ch.subheadings.find((h) => h.toLowerCase().includes(trimmedQuery));
              const snippet = matchedHeading || extractSnippet(ch.searchText, trimmedQuery);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id, { resetFilterIfMissing: false })}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    isSelected
                      ? "border-[var(--zf-orange)] bg-[var(--zf-orange-soft)]"
                      : "border-[var(--zf-line)] bg-[var(--zf-bg)]/70 hover:border-[var(--zf-orange-line)] hover:bg-[var(--zf-surface-2)]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-[var(--zf-orange-text)]">
                      {ch.no}
                    </span>
                    <span className="truncate text-xs font-bold text-[var(--zf-text)]">{ch.title}</span>
                  </div>
                  {snippet && (
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[var(--zf-text-3)]">
                      {snippet}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Reader Grid: Sticky TOC Sidebar + Chapter Content */}
      <div className="grid gap-8 lg:grid-cols-[276px_minmax(0,1fr)]">
        {/* Desktop Sticky TOC */}
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
          <nav
            aria-label="สารบัญคู่มือ"
            className="max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-4"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[var(--zf-line)] pb-2.5">
              <p className="text-xs font-bold text-[var(--zf-text-2)]">
                สารบัญ ({chapters.length} บท · {appVersion})
              </p>
              {activeChapter && viewMode === "focus" && activeChapterIndex >= 0 && (
                <span className="font-mono text-[11px] font-bold text-[var(--zf-orange-text)]">
                  {activeChapterIndex + 1}/{filteredChapters.length}
                </span>
              )}
            </div>

            {tocGroups.length === 0 ? (
              <p className="py-4 text-center text-xs text-[var(--zf-text-3)]">ไม่พบบทที่ตรงกับคำค้น</p>
            ) : (
              <div className="space-y-4">
                {tocGroups.map((group) => (
                  <div key={group.key}>
                    <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--zf-text-3)]">
                      {group.label}
                    </p>
                    <ol className="space-y-1">
                      {group.items.map((c) => {
                        const isActive = effectiveActiveId === c.id;
                        return (
                          <li key={c.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectChapter(c.id, { resetFilterIfMissing: false })}
                              aria-current={isActive ? "step" : undefined}
                              className={`flex w-full items-start gap-2 rounded-xl border-l-2 px-2.5 py-2 text-left text-xs transition-all sm:text-sm ${
                                isActive
                                  ? "border-l-[var(--zf-orange)] bg-[var(--zf-orange-soft)] font-semibold text-[var(--zf-text)]"
                                  : "border-l-transparent text-[var(--zf-text-2)] hover:bg-[var(--zf-surface-2)] hover:text-[var(--zf-text)]"
                              }`}
                            >
                              <span
                                className={`w-5 shrink-0 font-mono text-xs font-bold ${
                                  isActive ? "text-[var(--zf-orange-text)]" : "text-[var(--zf-orange-ink)]"
                                }`}
                              >
                                {c.no}
                              </span>
                              <span className="min-w-0 flex-1 leading-snug">{c.title}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
              </div>
            )}
          </nav>
        </aside>

        {/* Chapter Content Column */}
        <div className="min-w-0 space-y-6">
          {filteredChapters.length === 0 ? (
            <div className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-8 text-center">
              <p className="text-base font-bold text-[var(--zf-text)]">
                ไม่พบหัวข้อที่ตรงกับ &ldquo;{searchQuery.trim()}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[var(--zf-text-2)]">
                ลองเปลี่ยนคำค้นหา (เช่น Shopee, Gemini, Ctrl+., Wi-Fi, ต่ออายุ) หรือล้างตัวกรอง
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-4 inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-bold zf-glow-btn"
              >
                แสดงทั้งหมด {chapters.length} บท
              </button>
            </div>
          ) : (
            <>
              {/* Top quick step bar when in Focus Mode */}
              {viewMode === "focus" && activeChapter && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] px-4 py-3 text-xs">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="rounded-md bg-[var(--zf-orange)] px-2 py-0.5 font-mono font-extrabold text-[#09090b]">
                      {activeChapter.no}
                    </span>
                    <span className="truncate font-bold text-[var(--zf-text)]">
                      กำลังอ่าน: {activeChapter.title}
                    </span>
                    {activeChapter.figureCount > 0 && (
                      <span className="hidden shrink-0 text-[var(--zf-text-3)] sm:inline">
                        · {activeChapter.figureCount} ภาพ (คลิกขยายได้)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!prevChapter}
                      onClick={() => prevChapter && handleSelectChapter(prevChapter.id, { resetFilterIfMissing: false })}
                      className="rounded-lg border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] px-2.5 py-1.5 font-semibold text-[var(--zf-text)] disabled:cursor-not-allowed disabled:opacity-40 hover:border-[var(--zf-orange-line)]"
                    >
                      ← ก่อนหน้า
                    </button>
                    <button
                      type="button"
                      disabled={!nextChapter}
                      onClick={() => nextChapter && handleSelectChapter(nextChapter.id, { resetFilterIfMissing: false })}
                      className="rounded-lg border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] px-2.5 py-1.5 font-semibold text-[var(--zf-orange-text)] disabled:cursor-not-allowed disabled:opacity-40 hover:bg-[var(--zf-orange)] hover:text-[#09090b]"
                    >
                      บทถัดไป →
                    </button>
                  </div>
                </div>
              )}

              {/* Server-rendered chapter slots (kept in DOM for print/anchor/SSR; hidden in focus mode when inactive) */}
              <div
                onClick={handleProseClick}
                className="space-y-10 [&_figure_img]:cursor-zoom-in [&_figure_img]:transition-transform [&_figure_img:hover]:scale-[1.005]"
              >
                {chapters.map((c) => {
                  const matchesFilter = filteredChapters.some((f) => f.id === c.id);
                  const isVisible =
                    matchesFilter && (viewMode === "all" || c.id === effectiveActiveId);
                  return (
                    <div
                      key={c.id}
                      className={isVisible ? "block" : "hidden print:block!"}
                    >
                      {c.node}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Prev/Next Chapter Navigation Bar in Focus Mode */}
              {viewMode === "focus" && activeChapter && (
                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  {prevChapter ? (
                    <button
                      type="button"
                      onClick={() => handleSelectChapter(prevChapter.id, { resetFilterIfMissing: false })}
                      className="flex flex-col rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-4 text-left transition-colors hover:border-[var(--zf-orange-line)] hover:bg-[var(--zf-surface-2)]"
                    >
                      <span className="text-xs font-semibold text-[var(--zf-text-3)]">← บทก่อนหน้า</span>
                      <span className="mt-1 text-sm font-bold text-[var(--zf-text)]">
                        {prevChapter.no} · {prevChapter.title}
                      </span>
                    </button>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {nextChapter ? (
                    <button
                      type="button"
                      onClick={() => handleSelectChapter(nextChapter.id, { resetFilterIfMissing: false })}
                      className="flex flex-col items-end rounded-2xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)]/70 p-4 text-right transition-colors hover:bg-[var(--zf-orange-soft)]"
                    >
                      <span className="text-xs font-semibold text-[var(--zf-orange-text)]">บทถัดไป →</span>
                      <span className="mt-1 text-sm font-bold text-[var(--zf-text)]">
                        {nextChapter.no} · {nextChapter.title}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setViewMode("all")}
                      className="flex flex-col items-end rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] p-4 text-right transition-colors hover:border-[var(--zf-orange-line)]"
                    >
                      <span className="text-xs font-semibold text-[var(--zf-orange-text)]">ครบทุกบทแล้ว ✓</span>
                      <span className="mt-1 text-sm font-bold text-[var(--zf-text)]">
                        สลับเป็นโหมดดูทั้งหมด 13 บท
                      </span>
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Floating Chapter Picker Bar */}
      {activeChapter && (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-2 rounded-2xl border border-[var(--zf-orange-line)]/70 bg-[var(--zf-surface)]/95 p-2 shadow-[0_14px_34px_rgba(0,0,0,calc(0.75*var(--zf-shade)))] backdrop-blur-xl">
            <button
              type="button"
              disabled={!prevChapter}
              aria-label="บทก่อนหน้า"
              onClick={() => prevChapter && handleSelectChapter(prevChapter.id, { resetFilterIfMissing: false })}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--zf-line)] bg-[var(--zf-surface-2)] text-sm font-bold text-[var(--zf-text)] disabled:opacity-35"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-xl bg-[var(--zf-surface-2)]/80 px-3 py-2 text-left"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 rounded bg-[var(--zf-orange)] px-1.5 py-0.5 font-mono text-[11px] font-extrabold text-[#09090b]">
                  {activeChapter.no}
                </span>
                <span className="truncate text-xs font-bold text-[var(--zf-text)]">
                  {activeChapter.title}
                </span>
              </span>
              <span className="shrink-0 text-[11px] font-semibold text-[var(--zf-orange-text)]">
                สารบัญ ▾
              </span>
            </button>

            <button
              type="button"
              disabled={!nextChapter}
              aria-label="บทถัดไป"
              onClick={() => nextChapter && handleSelectChapter(nextChapter.id, { resetFilterIfMissing: false })}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-sm font-bold text-[var(--zf-orange-text)] disabled:opacity-35"
            >
              ›
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Sheet Chapter Drawer */}
      {isMobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="เลือกบทคู่มือ"
          className="fixed inset-0 z-50 flex items-end bg-black/75 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileDrawerOpen(false)}
        >
          <div
            className="max-h-[82vh] w-full overflow-y-auto rounded-t-3xl border-t border-[var(--zf-orange-line)]/50 bg-[var(--zf-surface)] p-5 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[var(--zf-line)] pb-3">
              <div>
                <p className="text-xs font-bold text-[var(--zf-orange-text)]">สารบัญคู่มือ ({appVersion})</p>
                <p className="text-sm font-extrabold text-[var(--zf-text)]">เลือกบทที่ต้องการอ่าน</p>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(false)}
                className="rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] px-3 py-1.5 text-xs font-bold text-[var(--zf-text)]"
              >
                ปิด ✕
              </button>
            </div>

            <div className="space-y-4">
              {tocGroups.map((group) => (
                <div key={group.key}>
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--zf-text-3)]">
                    {group.label}
                  </p>
                  <div className="space-y-1.5">
                    {group.items.map((c) => {
                      const isActive = effectiveActiveId === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handleSelectChapter(c.id, { resetFilterIfMissing: false })}
                          className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left ${
                            isActive
                              ? "border-[var(--zf-orange)] bg-[var(--zf-orange-soft)] text-[var(--zf-text)]"
                              : "border-[var(--zf-line)] bg-[var(--zf-surface-2)]/60 text-[var(--zf-text-2)]"
                          }`}
                        >
                          <span className="w-6 shrink-0 font-mono text-xs font-extrabold text-[var(--zf-orange-text)]">
                            {c.no}
                          </span>
                          <span className="min-w-0 flex-1 text-sm font-semibold">{c.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Image Zoom Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ขยายภาพประกอบคู่มือ"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => {
            setLightboxImage(null);
            lastTriggerRef.current?.focus();
          }}
        >
          <div
            className="relative flex max-h-[92vh] max-w-6xl flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              autoFocus
              onClick={() => {
                setLightboxImage(null);
                lastTriggerRef.current?.focus();
              }}
              className="self-end rounded-full border border-[var(--zf-ink)]/20 bg-[var(--zf-surface)] px-4 py-1.5 text-xs font-bold text-[var(--zf-strong)] hover:border-[var(--zf-orange)]"
            >
              ปิดภาพ ✕ (Esc)
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[78vh] w-auto rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] object-contain shadow-2xl"
            />
            {lightboxImage.alt && (
              <p className="max-w-3xl text-center text-xs leading-relaxed text-[var(--zf-text-2)] sm:text-sm">
                {lightboxImage.alt}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
