"use client";

import { CSSProperties, Fragment, useEffect, useMemo, useRef, useState } from "react";
import {
  PROMPT_CATEGORIES,
  PROMPT_ITEMS,
  PromptCategoryId,
} from "../prompts";

interface ProductVars {
  product: string;
  feature: string;
  price: string;
  audience: string;
}

const STORAGE_KEYS: Record<keyof ProductVars, string> = {
  product: "zf_pp_product",
  feature: "zf_pp_feature",
  price: "zf_pp_price",
  audience: "zf_pp_audience",
};

const MAX_VAR_LENGTH = 120;
const MAX_QUERY_LENGTH = 80;

function sanitizeUserInput(raw: unknown, maxLength: number): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/[\u0000-\u001F\u007F]/g, "").slice(0, maxLength);
}

const TOKEN_PATTERN = /(\[สินค้า\]|\[จุดเด่น\]|\[ราคา\]|\[กลุ่มลูกค้า\])/g;

function resolvePromptText(template: string, vars: ProductVars): string {
  const map: Record<string, string> = {
    "[สินค้า]": vars.product.trim(),
    "[จุดเด่น]": vars.feature.trim(),
    "[ราคา]": vars.price.trim(),
    "[กลุ่มลูกค้า]": vars.audience.trim(),
  };
  let output = template;
  for (const [token, value] of Object.entries(map)) {
    if (value) {
      output = output.split(token).join(value);
    }
  }
  return output;
}

function renderHighlightedTemplate(template: string, vars: ProductVars) {
  const map: Record<string, string> = {
    "[สินค้า]": vars.product.trim(),
    "[จุดเด่น]": vars.feature.trim(),
    "[ราคา]": vars.price.trim(),
    "[กลุ่มลูกค้า]": vars.audience.trim(),
  };

  return template.split(TOKEN_PATTERN).map((part, idx) => {
    if (!(part in map)) {
      return <Fragment key={idx}>{part}</Fragment>;
    }
    const filled = map[part];
    return (
      <mark
        key={idx}
        className={`rounded px-1 py-0.5 font-semibold ${
          filled
            ? "bg-[var(--zf-orange-soft)] text-[var(--zf-orange-text)] border border-[var(--zf-orange-line)]"
            : "bg-[var(--zf-surface-3)] text-[var(--zf-silver)]"
        }`}
      >
        {filled || part}
      </mark>
    );
  });
}

export function PromptLibrary() {
  const [vars, setVars] = useState<ProductVars>({
    product: "",
    feature: "",
    price: "",
    audience: "",
  });
  const [category, setCategory] = useState<PromptCategoryId>("all");
  const [query, setQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const catParam = new URLSearchParams(window.location.search).get("cat");
      if (catParam && PROMPT_CATEGORIES.some((entry) => entry.id === catParam)) {
        setCategory(catParam as PromptCategoryId);
      }
      try {
        setVars({
          product: sanitizeUserInput(window.localStorage.getItem(STORAGE_KEYS.product), MAX_VAR_LENGTH),
          feature: sanitizeUserInput(window.localStorage.getItem(STORAGE_KEYS.feature), MAX_VAR_LENGTH),
          price: sanitizeUserInput(window.localStorage.getItem(STORAGE_KEYS.price), MAX_VAR_LENGTH),
          audience: sanitizeUserInput(window.localStorage.getItem(STORAGE_KEYS.audience), MAX_VAR_LENGTH),
        });
      } catch {
        // Ignore storage errors in restricted contexts
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  function updateField(field: keyof ProductVars, value: string) {
    const clean = sanitizeUserInput(value, MAX_VAR_LENGTH);
    setVars((prev) => ({ ...prev, [field]: clean }));
    try {
      window.localStorage.setItem(STORAGE_KEYS[field], clean);
    } catch {
      // Ignore storage errors
    }
  }

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2400);
  }

  async function copyPrompt(template: string) {
    const finalText = resolvePromptText(template, vars);
    try {
      await navigator.clipboard.writeText(finalText);
      showToast("คัดลอกพรอมต์แล้ว — นำไปวางใน ChatGPT หรือ Gemini ได้เลย");
    } catch {
      showToast("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาเลือกข้อความเพื่อคัดลอก");
    }
  }

  const categoryLabels = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of PROMPT_CATEGORIES) {
      map.set(cat.id, cat.label);
    }
    return map;
  }, []);

  const filteredPrompts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PROMPT_ITEMS.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (!normalizedQuery) return true;
      const catLabel = categoryLabels.get(entry.category) ?? "";
      const haystack = `${entry.title} ${entry.template} ${catLabel}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [category, query, categoryLabels]);

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-6 md:py-16">
      <div className="text-center">
        <span
          style={{ "--i": 0 } as CSSProperties}
          className="zf-hero-step zf-pill-chip inline-flex flex-wrap items-center justify-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
        >
          <span className="font-bold text-[var(--zf-silver)]">เครื่องมือฟรีจาก ZenFlowAI</span>
          <span className="hidden opacity-45 sm:inline">·</span>
          <span className="text-[var(--zf-orange-text)]">ใช้ได้ทันทีบนมือถือและคอม</span>
        </span>
        <h1
          style={{ "--i": 1 } as CSSProperties}
          className="zf-hero-step mt-4 text-3xl font-extrabold tracking-tight text-[var(--zf-text)] sm:text-5xl"
        >
          คลังพรอมต์ป้ายยา{" "}
          <span className="bg-gradient-to-r from-[var(--zf-orange-ink)] to-[var(--zf-orange-text)] bg-clip-text text-transparent">
            ฟรี 50 แบบ
          </span>
        </h1>
        <p
          style={{ "--i": 2 } as CSSProperties}
          className="zf-hero-step mx-auto mt-3 max-w-2xl text-sm text-[var(--zf-text-2)] sm:text-base"
        >
          ฮุกเปิดคลิป · สคริปต์ 15 วิ · แคปชัน · รูปโฆษณา · คลิป AI · คัดสินค้า
          — ใส่ข้อมูลสินค้าครั้งเดียว ระบบเติมลงทุกพรอมต์ให้อัตโนมัติ
        </p>
      </div>

      {/* Product Auto-Fill Panel */}
      <section
        style={{ "--i": 3 } as CSSProperties}
        className="zf-hero-step zf-rim-card mt-8 rounded-2xl p-5 sm:p-6"
      >
        <h2 className="text-base font-bold text-[var(--zf-text)]">
          1. ใส่ข้อมูลสินค้าของคุณ (ระบบจำไว้ให้และเติมลงทั้ง 50 พรอมต์อัตโนมัติ)
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--zf-text-2)]">
            <span>ชื่อสินค้า [สินค้า]</span>
            <input
              type="text"
              maxLength={MAX_VAR_LENGTH}
              value={vars.product}
              onChange={(e) => updateField("product", e.target.value)}
              placeholder="เช่น กระบอกน้ำเก็บเย็น 900ml"
              className="rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-3 py-2.5 text-sm text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--zf-text-2)]">
            <span>จุดเด่น [จุดเด่น]</span>
            <input
              type="text"
              maxLength={MAX_VAR_LENGTH}
              value={vars.feature}
              onChange={(e) => updateField("feature", e.target.value)}
              placeholder="เช่น เก็บความเย็น 24 ชม."
              className="rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-3 py-2.5 text-sm text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--zf-text-2)]">
            <span>ราคา [ราคา]</span>
            <input
              type="text"
              maxLength={MAX_VAR_LENGTH}
              value={vars.price}
              onChange={(e) => updateField("price", e.target.value)}
              placeholder="เช่น 299 บาท"
              className="rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-3 py-2.5 text-sm text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--zf-text-2)]">
            <span>กลุ่มลูกค้า [กลุ่มลูกค้า]</span>
            <input
              type="text"
              maxLength={MAX_VAR_LENGTH}
              value={vars.audience}
              onChange={(e) => updateField("audience", e.target.value)}
              placeholder="เช่น พนักงานออฟฟิศ"
              className="rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-bg)] px-3 py-2.5 text-sm text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
            />
          </label>
        </div>
      </section>

      {/* Filter Tabs & Search */}
      <div className="mt-6 space-y-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="หมวดหมู่พรอมต์">
          {PROMPT_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                id={`prompt-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="prompt-library-panel"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--zf-orange)] text-[#09090b]"
                    : "border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] text-[var(--zf-text-2)] hover:text-[var(--zf-text)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          aria-label="ค้นหาพรอมต์"
          maxLength={MAX_QUERY_LENGTH}
          value={query}
          onChange={(e) => setQuery(sanitizeUserInput(e.target.value, MAX_QUERY_LENGTH))}
          placeholder="ค้นหาพรอมต์ เช่น ฮุก, 15 วิ, แคปชัน, Before/After..."
          className="w-full rounded-xl border border-[var(--zf-line-strong)] bg-[var(--zf-surface)] px-4 py-2.5 text-sm text-[var(--zf-text)] placeholder:text-[var(--zf-text-3)]"
        />
      </div>

      {/* Prompt Cards */}
      <div
        id="prompt-library-panel"
        role="tabpanel"
        aria-labelledby={`prompt-tab-${category}`}
        className="mt-6 space-y-3"
      >
        {filteredPrompts.length === 0 ? (
          <div className="rounded-2xl border border-[var(--zf-line)] bg-[var(--zf-surface)] p-10 text-center text-sm text-[var(--zf-text-2)]">
            ไม่พบพรอมต์ที่ตรงกับคำค้นหา
          </div>
        ) : (
          filteredPrompts.map((entry, idx) => (
            <article
              key={`${category}-${entry.id}`}
              style={{ "--i": Math.min(idx, 6) } as CSSProperties}
              className="zf-pop-item zf-rim-card rounded-2xl p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[var(--zf-orange-text)]">
                    #{entry.id}
                  </span>
                  <h3 className="text-base font-bold text-[var(--zf-text)]">{entry.title}</h3>
                  <span className="rounded-full bg-[var(--zf-surface-3)] px-2.5 py-0.5 text-[11px] text-[var(--zf-silver)]">
                    {categoryLabels.get(entry.category)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => copyPrompt(entry.template)}
                  className="inline-flex items-center rounded-lg px-3 py-1.5 text-xs zf-glow-btn"
                >
                  ก๊อปพรอมต์
                </button>
              </div>

              <pre className="mt-3 whitespace-pre-wrap break-words rounded-xl border border-[var(--zf-line)] bg-[var(--zf-bg)] p-3.5 font-sans text-sm leading-relaxed text-[var(--zf-text)]">
                {renderHighlightedTemplate(entry.template, vars)}
              </pre>

              <p className="mt-2 text-xs text-[var(--zf-text-3)]">
                ใช้กับ: <span className="text-[var(--zf-text-2)]">{entry.toolHint}</span>
              </p>
            </article>
          ))
        )}
      </div>

      {toastMessage && (
        <div
          role="status"
          className="zf-toast-pop fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[var(--zf-orange-line)] bg-[var(--zf-surface-2)]/95 px-5 py-2.5 text-xs font-semibold text-[var(--zf-text)] shadow-xl backdrop-blur-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
