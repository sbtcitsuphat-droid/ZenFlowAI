"use client";

import { useEffect } from "react";

const BLOCKED_SHIFT_OR_ALT_KEYS = new Set(["i", "j", "c", "k", "e"]);
const BLOCKED_SHIFT_OR_ALT_CODES = new Set(["KeyI", "KeyJ", "KeyC", "KeyK", "KeyE"]);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}

function isBlockedInspectShortcut(event: KeyboardEvent): boolean {
  if (event.key === "F12" || event.code === "F12") return true;
  const hasModifier = event.ctrlKey || event.metaKey;
  if (!hasModifier) return false;

  const key = event.key.toLowerCase();
  const code = event.code;

  // Block View Source (Ctrl/Cmd+U) and Save Page As (Ctrl/Cmd+S) outside editors
  if ((key === "u" || code === "KeyU") && !isEditableTarget(event.target)) return true;
  if ((key === "s" || code === "KeyS") && !isEditableTarget(event.target)) return true;

  // Block DevTools shortcuts across Windows/Linux (Ctrl+Shift+...) & macOS (Cmd+Opt+...)
  if (event.shiftKey || event.altKey) {
    if (BLOCKED_SHIFT_OR_ALT_KEYS.has(key) || BLOCKED_SHIFT_OR_ALT_CODES.has(code)) {
      return true;
    }
  }
  return false;
}

export function SourceGuard() {
  useEffect(() => {
    try {
      if (window.opener) {
        window.opener = null;
      }
    } catch {
      // Ignore cross-origin opener restrictions
    }

    // Warn users against Self-XSS social engineering in DevTools console
    console.warn(
      "%cคำเตือนด้านความปลอดภัย (ZenFlowAI)",
      "color:#ff9e00;font-size:16px;font-weight:bold;",
      "\nหากมีคนบอกให้ก๊อปโค้ดมาวางในหน้าต่างนี้ อย่าทำเด็ดขาด อาจเป็นมิจฉาชีพหลอกขโมยข้อมูลหรือบัญชีของคุณ"
    );

    const onContextMenu = (event: MouseEvent) => {
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isBlockedInspectShortcut(event)) {
        event.preventDefault();
      }
    };

    const onDragStart = (event: DragEvent) => {
      if (event.target instanceof Element && event.target.closest("img, video, svg")) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}
