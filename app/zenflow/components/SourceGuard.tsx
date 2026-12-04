"use client";

import { useEffect } from "react";

const BLOCKED_CTRL_SHIFT_KEYS = new Set(["i", "j", "c", "k"]);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}

function isBlockedInspectShortcut(event: KeyboardEvent): boolean {
  if (event.key === "F12") return true;
  const key = event.key.toLowerCase();
  const hasModifier = event.ctrlKey || event.metaKey;
  if (!hasModifier) return false;
  if (key === "u") return true;
  if (event.shiftKey && BLOCKED_CTRL_SHIFT_KEYS.has(key)) return true;
  if (event.altKey && BLOCKED_CTRL_SHIFT_KEYS.has(key)) return true;
  return false;
}

export function SourceGuard() {
  useEffect(() => {
    const onContextMenu = (event: MouseEvent) => {
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isBlockedInspectShortcut(event)) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
}
