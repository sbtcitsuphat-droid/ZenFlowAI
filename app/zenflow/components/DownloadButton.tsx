"use client";

import { useState } from "react";
import { DOWNLOAD_URL } from "../content";

interface DownloadButtonProps {
  label: string;
  className?: string;
}

export function DownloadButton({ label, className = "" }: DownloadButtonProps) {
  const [notice, setNotice] = useState<string | null>(null);

  function handleDownloadClick() {
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    if (isMobile) {
      setNotice("ไฟล์นี้ใช้สำหรับคอมพิวเตอร์ Windows 10/11 กรุณาเปิดลิงก์นี้บนคอมพิวเตอร์เพื่อติดตั้ง");
      return;
    }
    setNotice("กำลังเริ่มดาวน์โหลดไฟล์ติดตั้ง (.exe) หาก Windows แจ้งเตือน ให้กด More info → Run anyway");
  }

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <a
        href={DOWNLOAD_URL}
        download
        rel="noopener noreferrer"
        onClick={handleDownloadClick}
        className={className}
      >
        {label}
      </a>
      {notice && (
        <p className="max-w-md text-center text-xs text-[var(--zf-orange-hi)]">{notice}</p>
      )}
    </div>
  );
}
