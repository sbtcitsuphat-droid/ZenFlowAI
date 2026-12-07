"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TepylixBadge } from "./TepylixBadge";

const NAV_ITEMS = [
  { href: "/#showcase", id: "showcase", label: "โหมดงาน" },
  { href: "/#samples", id: "samples", label: "ตัวอย่างผลงาน" },
  { href: "/#features", id: "features", label: "ฟีเจอร์" },
  { href: "/#platforms", id: "platforms", label: "ช่องทางโพสต์" },
  { href: "/#pricing", id: "pricing", label: "ราคา" },
  { href: "/#guide", id: "guide", label: "5 ขั้นตอน" },
  { href: "/manual", id: "manual", label: "คู่มือ" },
  { href: "/free", id: "free", label: "คลังพรอมต์ฟรี" },
  { href: "/#faq", id: "faq", label: "FAQ" },
];

const SECTION_IDS = ["showcase", "samples", "features", "platforms", "pricing", "guide", "faq"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.location.pathname.startsWith("/manual")) {
      const frame = window.requestAnimationFrame(() => setActiveId("manual"));
      return () => window.cancelAnimationFrame(frame);
    }

    if (window.location.pathname.startsWith("/free")) {
      const frame = window.requestAnimationFrame(() => setActiveId("free"));
      return () => window.cancelAnimationFrame(frame);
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
          if (window.scrollY < 260) setActiveId("");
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
        if (bestId) setActiveId(bestId);
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`zf-nav-header sticky top-0 z-50 ${
        scrolled
          ? "px-4 pt-3 sm:px-6"
          : "border-b border-[var(--zf-line)] bg-[var(--zf-bg)]/80 backdrop-blur-md"
      }`}
    >
      <div
        className={`zf-nav-inner mx-auto flex items-center justify-between gap-3 ${
          scrolled
            ? "h-14 max-w-[1140px] rounded-full border border-[var(--zf-line-strong)] bg-[var(--zf-surface)]/88 px-3 pl-4 backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.65),0_0_24px_rgba(255,107,0,0.12)]"
            : "h-16 max-w-[1200px] px-5 sm:px-6"
        }`}
      >
        <Link
          href="/#top"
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
            className="hidden whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold zf-ghost-btn xl:inline-flex"
          >
            พรอมต์ฟรี 50 แบบ
          </Link>
          <Link
            href="/#download"
            className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] zf-glow-btn"
          >
            <span>ทดลองฟรี 3 วัน</span>
            <span aria-hidden="true" className="zf-arrow-nudge text-xs">
              →
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
