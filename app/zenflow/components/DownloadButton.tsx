"use client";

import { useState } from "react";
import { DOWNLOAD_URL } from "../content";
import { useDevice } from "./useDevice";

interface DownloadButtonProps {
  label: string;
  className?: string;
  /** On an Android phone, lead to the Android app instead of offering to send the link to a computer. */
  androidLabel?: string;
}

export function DownloadButton({ label, className = "", androidLabel }: DownloadButtonProps) {
  const device = useDevice();
  const [notice, setNotice] = useState<string | null>(null);

  if (device === "android" && androidLabel) {
    return (
      <a href="#download-android" className={className}>
        {androidLabel}
      </a>
    );
  }

  /** The installer is useless on a phone, so the page address goes to the computer instead. */
  async function sendToComputer() {
    const url = `${window.location.origin}${window.location.pathname}#download`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "ดาวน์โหลด ZenFlowAI สำหรับ Windows", url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNotice("คัดลอกลิงก์แล้ว ส่งให้ตัวเองทาง LINE หรืออีเมล แล้วเปิดบนคอม Windows");
    } catch {
      setNotice(`เปิด ${url} บนคอม Windows เพื่อดาวน์โหลด`);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      {device === "computer" ? (
        <a
          href={DOWNLOAD_URL}
          download
          rel="noopener noreferrer"
          onClick={() =>
            setNotice("กำลังเริ่มดาวน์โหลดไฟล์ติดตั้ง (.exe) หาก Windows แจ้งเตือน ให้กด More info แล้วกด Run anyway")
          }
          className={className}
        >
          {label}
        </a>
      ) : (
        <button type="button" onClick={sendToComputer} className={className}>
          ส่งลิงก์ไปเปิดบนคอม
        </button>
      )}
      <p role="status" className="max-w-md text-sm text-[var(--zf-orange-text)] empty:hidden">
        {notice}
      </p>
    </div>
  );
}
