"use client";

import { useState } from "react";
import { ANDROID_DOWNLOAD_URL, ANDROID_VERSION } from "../content";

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
      setNotice(
        "ไฟล์ .apk ใช้ได้เฉพาะมือถือ Android 8.0 ขึ้นไป (ไม่รองรับ iPhone/iPad)"
      );
      return;
    }
    if (/Android/i.test(ua)) {
      setNotice(
        `กำลังดาวน์โหลด ZenFlowAI-${ANDROID_VERSION}.apk เมื่อโหลดเสร็จให้แตะเปิดไฟล์เพื่อติดตั้ง (หาก Play Protect เตือน ให้ดูวิธีติดตั้ง 4 ขั้นด้านล่าง)`
      );
      return;
    }
    setNotice(
      `กำลังดาวน์โหลด ZenFlowAI-${ANDROID_VERSION}.apk สำหรับมือถือ Android — โอนไฟล์เข้ามือถือหรือเปิดหน้านี้จากมือถือ Android เพื่อติดตั้งได้เลย`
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
        <p className="max-w-md text-center text-xs text-[var(--zf-orange-hi)]">
          {notice}
        </p>
      )}
    </div>
  );
}
