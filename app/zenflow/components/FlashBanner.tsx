"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface CountdownState {
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
}

const DEFAULT_COUNTDOWN: CountdownState = {
  days: 28,
  hours: "01",
  minutes: "54",
  seconds: "20",
};

function padTwo(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}

function calcCountdown(targetMs: number): CountdownState {
  const totalSec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    days,
    hours: padTwo(hours),
    minutes: padTwo(minutes),
    seconds: padTwo(seconds),
  };
}

export function FlashBanner() {
  const [countdown, setCountdown] = useState<CountdownState>(DEFAULT_COUNTDOWN);

  useEffect(() => {
    const durationMs = ((28 * 24 + 1) * 3600 + 54 * 60 + 20) * 1000;
    const targetMs = Date.now() + durationMs;
    const timer = setInterval(() => {
      setCountdown(calcCountdown(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative z-40 bg-gradient-to-r from-[var(--zf-orange-lo)] via-[var(--zf-orange)] to-[var(--zf-orange-hi)] px-4 py-2 text-[#09090b]">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-semibold sm:text-sm">
        <span>
          <strong className="font-extrabold">Flash Sale</strong> แพ็กเกจขายขาด{" "}
          <strong className="font-extrabold">โปรตอนนี้ ฿999</strong>{" "}
          <span className="opacity-85">
            จาก <span className="line-through">฿1,490</span> · ทดลองใช้ฟรี 3 วัน
          </span>
        </span>

        <div className="flex items-center gap-1.5">
          <span className="opacity-85">เหลือเวลา</span>
          <div className="flex items-center gap-1 font-mono text-xs font-bold text-[var(--zf-text)]">
            {countdown.days > 0 && (
              <span className="rounded-md bg-[#09090b]/80 px-2 py-0.5">
                {countdown.days} วัน
              </span>
            )}
            <span className="rounded-md bg-[#09090b]/80 px-1.5 py-0.5">{countdown.hours}</span>
            <span className="text-[#09090b]">:</span>
            <span className="rounded-md bg-[#09090b]/80 px-1.5 py-0.5">{countdown.minutes}</span>
            <span className="text-[#09090b]">:</span>
            <span className="rounded-md bg-[#09090b]/80 px-1.5 py-0.5">{countdown.seconds}</span>
          </div>
        </div>

        <Link
          href="/#pricing"
          className="font-bold underline underline-offset-4 transition-opacity hover:opacity-75"
        >
          ดูราคา
        </Link>
      </div>
    </div>
  );
}
