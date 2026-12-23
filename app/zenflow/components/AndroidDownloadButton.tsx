"use client";

import { useState } from "react";
import { ANDROID_DOWNLOAD_URL } from "../content";

interface AndroidDownloadButtonProps {
  label: string;
  className?: string;
}

export function AndroidDownloadButton({
  label,
  className = "",
}: AndroidDownloadButtonProps) {
  const [notice, setNotice] = useState<string | null>(null);

  function handleDownloadClick() {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(ua)) {
      setNotice("แอปนี้รองรับเฉพาะมือถือ Android (ยังไม่รองรับ iPhone/iPad)");
      return;
    }
    if (/Android/i.test(ua)) {
      setNotice(
        "กำลังดาวน์โหลดแอป ZenFlowAI — โหลดเสร็จแล้วแตะเปิดไฟล์เพื่อติดตั้งได้เลย (หาก Play Protect เตือน ให้กดดูวิธีติดตั้งด้านล่าง)"
      );
      return;
    }
    setNotice(
      "กำลังดาวน์โหลดไฟล์ติดตั้งสำหรับมือถือ Android — ส่งไฟล์เข้ามือถือหรือเปิดหน้านี้บนมือถือ Android เพื่อติดตั้งได้เลย"
    );
  }

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <a
        href={ANDROID_DOWNLOAD_URL}
        download
        rel="noopener noreferrer"
        onClick={handleDownloadClick}
        className={className}
      >
        {label}
      </a>
      {notice && (
        <p className="max-w-md text-center text-xs text-[var(--zf-orange-text)]">
          {notice}
        </p>
      )}
    </div>
  );
}
