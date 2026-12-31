"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { assetUrl, LINE_SUPPORT_URL } from "../content";
import { SantaHatBadge } from "./FestiveDecor";
import { Icon } from "./Icon";
import { SupportMenu } from "./SupportMenu";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/#samples", id: "samples", label: "ผลงาน" },
  { href: "/#features", id: "features", label: "ความสามารถ" },
  { href: "/#pricing", id: "pricing", label: "ราคา" },
  { href: "/#tutorial", id: "tutorial", label: "วิธีใช้" },
  { href: "/manual", id: "manual", label: "คู่มือ" },
  { href: "/free", id: "free", label: "พรอมต์ฟรี" },
];

const MOBILE_EXTRA_ITEMS = [
  { href: "/key", id: "key", label: "เช็กคีย์ / กู้คีย์" },
  { href: "/#faq", id: "faq", label: "คำถามที่พบบ่อย" },
];

const SECTION_IDS = ["samples", "features", "pricing", "tutorial"];

export function Navbar() {
  const pathname = usePathname() || "/";
  const [scrollSectionId, setScrollSectionId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const page = pathname.split("/")[1] ?? "";
  const activeId = page || scrollSectionId;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Marks the menu item of the section that crosses the upper part of the screen.
  useEffect(() => {
    if (page) return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setScrollSectionId(SECTION_IDS.find((id) => visible.has(id)) ?? "");
      },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [page]);

  return (
    <header className="zf-header-glass sticky top-0 z-50 border-b border-[var(--zf-line)]">
      <div className="zf-wrap flex h-[68px] items-center justify-between gap-3 max-[399px]:gap-2">
        <Link
          href="/#top"
          onClick={() => setMobileOpen(false)}
          className="flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap max-[399px]:gap-1.5"
        >
          <span className="relative inline-flex">
            <Image
              src={assetUrl("/zenflow-logo.jpg")}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-[11px] object-cover ring-1 ring-[var(--zf-line-strong)]"
              priority
            />
            <SantaHatBadge />
          </span>
          <span className="text-xl font-extrabold tracking-tight max-[399px]:text-base max-[359px]:hidden">
            ZenFlow<span className="text-[var(--zf-orange-text)]">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="เมนูหลัก">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`inline-flex h-11 items-center whitespace-nowrap rounded-[10px] px-3.5 text-base font-medium ${
                  isActive
                    ? "bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                    : "text-[var(--zf-text-2)] hover:bg-[var(--zf-surface-2)] hover:text-[var(--zf-text)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 max-[399px]:gap-1.5">
          <SupportMenu placement="header" />
          <ThemeToggle />
          <Link
            href="/#download"
            onClick={() => setMobileOpen(false)}
            className="zf-glow-btn inline-flex h-11 items-center whitespace-nowrap rounded-[10px] px-3.5 text-sm max-[399px]:px-2.5 sm:px-5 sm:text-base"
          >
            ทดลองฟรี<span className="hidden sm:inline">&nbsp;3 วัน</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--zf-line-strong)] lg:hidden"
          >
            <Icon name={mobileOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="เมนูมือถือ"
          className="absolute inset-x-0 top-full border-b border-[var(--zf-line)] bg-[var(--zf-bg)] shadow-xl lg:hidden"
        >
          <div className="zf-wrap grid grid-cols-2 gap-2 py-4">
            {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-12 items-center rounded-[10px] border px-3.5 text-base font-medium ${
                  activeId === item.id
                    ? "border-[var(--zf-orange-line)] bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)]"
                    : "border-[var(--zf-line)] text-[var(--zf-text)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={LINE_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="zf-btn zf-ghost-btn col-span-2"
            >
              <Icon name="chat" />
              ช่วยเหลือทาง LINE
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
