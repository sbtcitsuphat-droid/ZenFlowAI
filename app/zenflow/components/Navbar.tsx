"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TepylixBadge } from "./TepylixBadge";

const NAV_ITEMS = [
  { href: "/#showcase", id: "showcase", label: "โหมดงาน" },
  { href: "/#samples", id: "samples", label: "ตัวอย่างผลงาน" },
  { href: "/#tutorial", id: "tutorial", label: "วิดีโอสอนใช้" },
  { href: "/#features", id: "features", label: "ฟีเจอร์" },
  { href: "/#platforms", id: "platforms", label: "ช่องทางโพสต์" },
  { href: "/#pricing", id: "pricing", label: "ราคา" },
  { href: "/#guide", id: "guide", label: "5 ขั้นตอน" },
  { href: "/manual", id: "manual", label: "คู่มือ" },
  { href: "/free", id: "free", label: "คลังพรอมต์ฟรี" },
  { href: "/#faq", id: "faq", label: "FAQ" },
];

const SECTION_IDS = ["showcase", "samples", "tutorial", "features", "platforms", "pricing", "guide", "faq"];

export function Navbar() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [scrollSectionId, setScrollSectionId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeId = pathname.startsWith("/manual")
    ? "manual"
    : pathname.startsWith("/free")
      ? "free"
      : scrollSectionId;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (pathname.startsWith("/manual") || pathname.startsWith("/free")) {
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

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

        if (visibleMap.size === 0) {
          if (window.scrollY < 260) setScrollSectionId("");
          return;
        }

        let bestId = "";
        let bestRatio = -1;
        for (const [id, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setScrollSectionId(bestId);
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={`zf-nav-header sticky top-0 z-50 ${
        scrolled
          ? "px-4 pt-3 sm:px-6"
          : "border-b border-[var(--zf-line)] bg-[var(--zf-bg)]/85 backdrop-blur-md"
      }`}
    >
      <div
        className={`zf-nav-inner mx-auto flex items-center justify-between gap-3 ${
          scrolled
            ? "h-14 max-w-[1220px] rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-surface)]/92 px-3 pl-4 backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.65),0_0_24px_rgba(255,107,0,0.12)]"
            : "h-16 max-w-[1220px] px-5 sm:px-6"
        }`}
      >
        <Link
          href="/#top"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full focus-visible:outline-none"
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[var(--zf-orange-line)] shadow-[0_0_16px_rgba(255,107,0,0.28)]">
            <Image
              src="/zenflow-logo.jpg"
              alt="ZenFlowAI Logo"
              width={36}
              height={36}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight italic">
              <span className="text-[var(--zf-silver)]">ZenFlow</span>
              <span className="text-[var(--zf-orange-hi)]">AI</span>
            </span>
            <span className="hidden items-center gap-1.5 border-l border-[var(--zf-line-strong)] pl-2 xl:inline-flex">
              <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--zf-text-3)]">
                by
              </span>
              <TepylixBadge size="xs" />
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex lg:gap-1" aria-label="เมนูหลัก">
          {NAV_ITEMS.map((navItem) => {
            const isActive = activeId === navItem.id;
            return (
              <Link
                key={navItem.href}
                href={navItem.href}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium lg:px-3 ${
                  isActive
                    ? "bg-white/10 text-[var(--zf-text)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                    : "text-[var(--zf-text-2)] hover:bg-white/[0.06] hover:text-[var(--zf-text)]"
                }`}
              >
                {navItem.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/free"
            className="hidden whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold zf-ghost-btn 2xl:inline-flex"
          >
            พรอมต์ฟรี 50 แบบ
          </Link>
          <Link
            href="/#download"
            onClick={() => setMobileOpen(false)}
            className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] zf-glow-btn"
          >
            <span>ทดลองฟรี 3 วัน</span>
            <span aria-hidden="true" className="zf-arrow-nudge text-xs">
              →
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "ปิดเมนูนำทาง" : "เปิดเมนูนำทาง"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-surface-2)] text-[var(--zf-text)] md:hidden"
          >
            {mobileOpen ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="เมนูมือถือ"
          className="mx-auto mt-2 max-w-[1140px] rounded-2xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((navItem) => {
              const isActive = activeId === navItem.id;
              return (
                <Link
                  key={navItem.href}
                  href={navItem.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "border border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-hi)]"
                      : "text-[var(--zf-text-2)] hover:bg-white/[0.06] hover:text-[var(--zf-text)]"
                  }`}
                >
                  {navItem.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
